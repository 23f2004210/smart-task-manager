from flask_sqlalchemy import SQLAlchemy
import os

# Create the SQLAlchemy object to be initialized later in app.py
db = SQLAlchemy()

class Task(db.Model):
    """
    SQLAlchemy Model representing the 'tasks' table.
    """
    __tablename__ = 'tasks'
    
    id = db.Column(db.Integer, primary_key=True, autoincrement=True)
    title = db.Column(db.String, nullable=False)
    duration = db.Column(db.Integer, nullable=False)
    priority = db.Column(db.String, nullable=False)
    deadline = db.Column(db.String, nullable=True)
    completed = db.Column(db.Integer, default=0)

    def to_dict(self):
        """Helper to convert the model instance into a JSON-serializable dictionary."""
        return {
            'id': self.id,
            'title': self.title,
            'duration': self.duration,
            'priority': self.priority,
            'deadline': self.deadline,
            'completed': self.completed
        }

def add_task(title, duration, priority, deadline=None):
    """Insert a new task into the database using SQLAlchemy."""
    new_task = Task(title=title, duration=duration, priority=priority, deadline=deadline, completed=0)
    db.session.add(new_task)
    db.session.commit()
    return new_task.id

def get_all_tasks():
    """Retrieve all tasks from the database."""
    tasks = Task.query.all()
    # Return as list of dicts to remain backwards compatible with original routes
    return [task.to_dict() for task in tasks]

def delete_task(task_id):
    """Delete a specific task from the database by its ID."""
    task = db.session.get(Task, task_id)
    if task:
        db.session.delete(task)
        db.session.commit()

def toggle_task(task_id):
    """Toggle the completion status of a specific task."""
    task = db.session.get(Task, task_id)
    if task:
        task.completed = 0 if task.completed else 1
        db.session.commit()
        return task.completed
    return None
