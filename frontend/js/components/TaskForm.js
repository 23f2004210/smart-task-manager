export default {
    template: `
        <div class="bg-slate-900/40 backdrop-blur-xl p-7 rounded-3xl shadow-2xl shadow-slate-950/50 border border-white/10 relative overflow-hidden group transition-colors duration-500">
            <h2 class="text-2xl font-bold text-white mb-6 flex items-center tracking-tight">
                <div class="p-2 bg-indigo-500/20 rounded-lg mr-3 text-indigo-400">
                    <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v3m0 0v3m0-3h3m-3 0H9m12 0a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                </div>
                New Task
            </h2>
            <form @submit.prevent="submitTask" class="space-y-5 relative z-10">
                <div>
                    <label class="block text-sm font-semibold text-slate-300 mb-1.5">Task Title <span class="text-rose-500">*</span></label>
                    <input v-model="form.title" type="text" required class="w-full px-5 py-3 bg-slate-950/50 border border-slate-700/50 rounded-xl focus:ring-2 focus:border-indigo-500 focus:ring-indigo-500/50 transition-all duration-300 outline-none text-slate-100 placeholder-slate-500 shadow-inner" placeholder="E.g., Design System Architecture">
                </div>
                
                <div class="grid grid-cols-2 gap-5">
                    <div>
                        <label class="block text-sm font-semibold text-slate-300 mb-1.5">Duration (min) <span class="text-rose-500">*</span></label>
                        <input v-model.number="form.duration" type="number" min="1" required class="w-full px-5 py-3 bg-slate-950/50 border border-slate-700/50 rounded-xl focus:ring-2 focus:border-indigo-500 focus:ring-indigo-500/50 transition-all duration-300 outline-none text-slate-100 shadow-inner" placeholder="30">
                    </div>
                    <div>
                        <label class="block text-sm font-semibold text-slate-300 mb-1.5">Priority</label>
                        <select v-model="form.priority" class="w-full px-5 py-3 bg-slate-950/50 border border-slate-700/50 rounded-xl focus:ring-2 focus:border-indigo-500 focus:ring-indigo-500/50 transition-all duration-300 outline-none cursor-pointer text-slate-100 shadow-inner">
                            <option value="High">🔴 High</option>
                            <option value="Medium">🟡 Medium</option>
                            <option value="Low">🟢 Low</option>
                        </select>
                    </div>
                </div>
                
                <div>
                    <label class="block text-sm font-semibold text-slate-300 mb-1.5">Deadline (Date & Time)</label>
                    <input v-model="form.deadline" type="datetime-local" class="w-full px-5 py-3 bg-slate-950/50 border border-slate-700/50 rounded-xl focus:ring-2 focus:border-indigo-500 focus:ring-indigo-500/50 transition-all duration-300 outline-none cursor-pointer text-slate-100 shadow-inner">
                </div>
                
                <button type="submit" :disabled="loading" class="w-full mt-8 bg-gradient-to-r from-indigo-600 to-indigo-500 hover:from-indigo-500 hover:to-indigo-400 disabled:opacity-70 text-white font-bold py-4 px-6 rounded-xl shadow-lg shadow-indigo-500/20 transform hover:-translate-y-1 transition-all duration-300 flex justify-center items-center group overflow-hidden relative border border-white/5">
                    <span class="absolute w-0 h-0 transition-all duration-500 ease-out bg-white rounded-full group-hover:w-full group-hover:h-56 opacity-10"></span>
                    <span class="relative flex items-center">
                        <span v-if="loading" class="animate-spin inline-block w-5 h-5 border-2 border-current border-t-transparent rounded-full mr-2"></span>
                        <svg v-else class="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6"></path></svg>
                        {{ loading ? 'Saving...' : 'Add Task to Queue' }}
                    </span>
                </button>
            </form>
        </div>
    `,
    data() {
        return {
            form: {
                title: '',
                duration: 30,
                priority: 'Medium',
                deadline: ''
            },
            loading: false
        };
    },
    methods: {
        async submitTask() {
            this.loading = true;
            try {
                const response = await fetch('http://localhost:5000/api/tasks', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(this.form)
                });
                if (response.ok) {
                    this.$emit('task-added');
                    this.form.title = '';
                    this.form.duration = 30;
                    this.form.deadline = '';
                    this.form.priority = 'Medium';
                }
            } catch (error) {
                console.error('Error adding task:', error);
            } finally {
                this.loading = false;
            }
        }
    }
}
