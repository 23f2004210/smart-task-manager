import TaskForm from '../components/TaskForm.js';
import TaskList from '../components/TaskList.js';
import ScheduleView from '../components/ScheduleView.js';

const API_URL = 'http://localhost:5000/api';

export default {
    components: {
        'task-form': TaskForm,
        'task-list': TaskList,
        'schedule-view': ScheduleView
    },
    template: `
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 xl:gap-10">
            <!-- Left Sidebar (Forms/Lists) -->
            <div class="lg:col-span-5 space-y-8">
                <task-form @task-added="fetchTasks"></task-form>
                <task-list :tasks="tasks" @delete-task="deleteTask" @toggle-task="toggleTask"></task-list>
            </div>
            
            <!-- Right Content (Schedule Output) -->
            <div class="lg:col-span-7">
                <schedule-view :schedule="schedule" @generate="fetchSchedule"></schedule-view>
            </div>
        </div>
    `,
    data() {
        return {
            tasks: [],
            schedule: []
        };
    },
    methods: {
        async fetchTasks() {
            try {
                const response = await fetch(`${API_URL}/tasks`);
                this.tasks = await response.json();
            } catch (error) {
                console.error('Error fetching tasks:', error);
            }
        },
        async fetchSchedule(startTime = '09:00') {
            try {
                const response = await fetch(`${API_URL}/schedule?start_time=${startTime}`);
                this.schedule = await response.json();
            } catch (error) {
                console.error('Error fetching schedule:', error);
            }
        },
        async deleteTask(taskId) {
            try {
                await fetch(`${API_URL}/tasks/${taskId}`, { method: 'DELETE' });
                this.fetchTasks(); 
                if (this.schedule.length > 0) {
                    this.fetchSchedule();
                }
            } catch (error) {
                console.error('Error deleting task:', error);
            }
        },
        async toggleTask(taskId) {
            try {
                await fetch(`${API_URL}/tasks/${taskId}/toggle`, { method: 'PUT' });
                this.fetchTasks();
                if (this.schedule.length > 0) {
                    this.fetchSchedule();
                }
            } catch (error) {
                console.error('Error toggling task:', error);
            }
        }
    },
    mounted() {
        this.fetchTasks();
    }
}
