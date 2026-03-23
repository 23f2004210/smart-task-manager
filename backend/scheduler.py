from datetime import datetime, timedelta

def priority_score(priority):
    """
    Convert a priority string into a numerical score to aid in sorting.
    Higher values mean higher priority.
    """
    scores = {'high': 3, 'medium': 2, 'low': 1}
    return scores.get(priority.lower(), 0)

def generate_schedule(tasks, start_time_str='09:00'):
    """
    Generate an optimal schedule for the given tasks based on priority, deadline, and duration.
    
    Args:
        tasks (list[dict]): A list of task dictionaries.
        start_time_str (str): The time to start the schedule, e.g., '09:00'.
        
    Returns:
        list[dict]: The scheduled slots with start_time and end_time assigned to each task.
    """
    def sort_key(task):
        # We invert priority score so higher priority tasks sort first (smaller negative number)
        p_score = -priority_score(task['priority'])
        
        # For deadline, we want earlier deadlines first. If no deadline, we put it at the end (e.g., 23:59)
        deadline = task.get('deadline')
        d_val = deadline if deadline else '23:59'
        
        duration = task['duration']
        
        # The secondary sorting criteria is the deadline, and ternary is duration
        return (p_score, d_val, duration)
        
    # Sort the tasks based on our priority heuristic
    sorted_tasks = sorted(tasks, key=sort_key)
    
    current_time = datetime.strptime(start_time_str, '%H:%M')
    schedule = []
    
    for task in sorted_tasks:
        start_str = current_time.strftime('%H:%M')
        # Add duration minutes
        end_time = current_time + timedelta(minutes=task['duration'])
        end_str = end_time.strftime('%H:%M')
        
        schedule.append({
            'task': task,
            'start_time': start_str,
            'end_time': end_str
        })
        current_time = end_time
        
    return schedule
