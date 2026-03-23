import mimetypes
from flask import Flask, request, jsonify, send_from_directory, render_template
from flask_cors import CORS
from models import db, add_task, get_all_tasks, delete_task, toggle_task
import os
from scheduler import generate_schedule

# Force correct MIME type for JS modules on Windows
mimetypes.add_type('application/javascript', '.js')
mimetypes.add_type('text/css', '.css')

app = Flask(__name__, static_folder='../frontend', template_folder='../frontend', static_url_path='/')

app.config['SQLALCHEMY_DATABASE_URI'] = 'sqlite:///' + os.path.join(os.path.dirname(__file__), 'tasks.db')
app.config['SQLALCHEMY_TRACK_MODIFICATIONS'] = False

db.init_app(app)

with app.app_context():
    db.create_all()

CORS(app)

@app.route('/')
def index():
    return render_template('index.html')

@app.route('/<path:path>')
def serve_static(path):
    """
    Serve static files (JS, CSS, images) from the frontend directory.
    """
    return send_from_directory(app.static_folder, path)

@app.route('/api/tasks', methods=['GET'])
def get_tasks():
    """
    API endpoint to retrieve all tasks from the database.
    """
    tasks = get_all_tasks()
    return jsonify(tasks)

@app.route('/api/tasks', methods=['POST'])
def create_task():
    """
    API endpoint to create a new task.
    Expects JSON payload with: title, duration, priority, and optionally deadline.
    Returns the created task ID and a success message.
    """
    data = request.json
    title = data.get('title')
    duration = data.get('duration')
    priority = data.get('priority')
    deadline = data.get('deadline')         # Optional 
    
    if not all([title, duration, priority]):
        return jsonify({'error': 'Missing required fields'}), 400
        
    task_id = add_task(title, int(duration), priority, deadline)
    return jsonify({'id': task_id, 'message': 'Task added successfully'}), 201

@app.route('/api/tasks/<int:task_id>', methods=['DELETE'])
def remove_task(task_id):
    """
    API endpoint to delete a task by its ID.
    """
    delete_task(task_id)
    return jsonify({'message': 'Task deleted successfully'})

@app.route('/api/tasks/<int:task_id>/toggle', methods=['PUT'])
def toggle_task_route(task_id):
    """
    API endpoint to toggle the completion status of a task by its ID.
    Returns the new completion status.
    """
    new_status = toggle_task(task_id)
    if new_status is not None:
        return jsonify({'message': 'Task status updated', 'completed': new_status})
    return jsonify({'error': 'Task not found'}), 404

@app.route('/api/schedule', methods=['GET'])
def get_schedule():
    """
    API endpoint to generate an optimal schedule based on active (incomplete) tasks.
    Accepts an optional 'start_time' query parameter (default: 09:00).
    """
    tasks = get_all_tasks()
    active_tasks = [t for t in tasks if not t.get('completed', 0)]
    start_time = request.args.get('start_time', '09:00')
    schedule = generate_schedule(active_tasks, start_time)
    return jsonify(schedule)

@app.route('/api/schedule/export', methods=['GET'])
def export_schedule():
    """
    API endpoint to export the generated schedule as a .ics file (iCalendar format)
    for import into Google Calendar, Apple Calendar, or Outlook.
    """
    from datetime import datetime, timedelta
    import time
    from flask import Response
    
    tasks = get_all_tasks()
    active_tasks = [t for t in tasks if not t.get('completed', 0)]
    start_time = request.args.get('start_time', '09:00')
    schedule = generate_schedule(active_tasks, start_time)
    
    now = datetime.utcnow().strftime('%Y%m%dT%H%M%SZ')
    
    # Timezone offset calculation to convert local floating time into concrete UTC parameters required by strict calendar apps
    is_dst = time.daylight and time.localtime().tm_isdst > 0
    utc_offset = - (time.altzone if is_dst else time.timezone)
    today_start = datetime.today().replace(hour=0, minute=0, second=0, microsecond=0)
    
    ics_content = [
        "BEGIN:VCALENDAR",
        "VERSION:2.0",
        "PRODID:-//SmartApp//Smart Task Scheduler//EN",
        "CALSCALE:GREGORIAN",
        "METHOD:PUBLISH"
    ]
    
    # Iterate over each scheduled slot and create a VEVENT
    for slot in schedule:
        # Start Time formatting to UTC
        sh, sm = map(int, slot['start_time'].split(':'))
        s_dt = today_start + timedelta(hours=sh, minutes=sm)
        s_utc = s_dt - timedelta(seconds=utc_offset)
        start_dt_str = s_utc.strftime('%Y%m%dT%H%M%SZ')
        
        # End Time formatting to UTC
        eh, em = map(int, slot['end_time'].split(':'))
        e_dt = today_start + timedelta(hours=eh, minutes=em)
        e_utc = e_dt - timedelta(seconds=utc_offset)
        end_dt_str = e_utc.strftime('%Y%m%dT%H%M%SZ')
        
        ics_content.extend([
            "BEGIN:VEVENT",
            f"UID:{slot['task']['id']}-{now}@smarttaskscheduler.com",
            f"DTSTAMP:{now}",
            f"DTSTART:{start_dt_str}",
            f"DTEND:{end_dt_str}",
            f"SUMMARY:{slot['task']['title']}",
            f"DESCRIPTION:Duration: {slot['task']['duration']} mins",
            "STATUS:CONFIRMED",
            "END:VEVENT"
        ])
        
    ics_content.append("END:VCALENDAR")
    
    # Ensure exact CRLF endings and a trailing CRLF
    ics_text = "\r\n".join(ics_content) + "\r\n"
    
    return Response(
        ics_text,
        mimetype="text/calendar",
        headers={"Content-Disposition": "attachment; filename=smart-schedule.ics"}
    )

if __name__ == '__main__':
    app.run(debug=True, port=5000)
