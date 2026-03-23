export default {
    props: ['tasks'],
    template: `
        <div class="bg-slate-900/40 backdrop-blur-xl p-6 sm:p-8 rounded-[2rem] shadow-2xl shadow-slate-950/50 border border-white/10 relative overflow-hidden transition-colors duration-500">

            <div class="flex items-center justify-between mb-8 relative z-10">
                <h2 class="text-2xl font-bold text-white flex items-center tracking-tight">
                    <div class="p-2.5 bg-purple-500/20 rounded-xl mr-4 text-purple-400 shadow-lg border border-purple-500/20">
                        <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01"></path></svg>
                    </div>
                    Your Tasks
                </h2>
                <span class="bg-slate-800/80 text-slate-300 text-sm font-bold px-4 py-1.5 rounded-full shadow-inner border border-slate-700">{{ tasks.length }}</span>
            </div>
            
            <div v-if="tasks.length === 0" class="text-center py-12 bg-slate-950/40 rounded-2xl border border-dashed border-slate-700/50 relative z-10 transition-colors duration-500 hidden-scrollbar">
                <div class="w-20 h-20 bg-slate-800/80 rounded-full flex items-center justify-center mx-auto shadow-sm mb-4 border border-slate-700/50">
                    <svg class="w-10 h-10 text-slate-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                    </svg>
                </div>
                <p class="text-slate-400 font-medium">No tasks added yet.<br>Start organizing your day above!</p>
            </div>
            
            <div v-else class="space-y-4 max-h-[500px] overflow-y-auto pr-2 relative z-10 hidden-scrollbar cursor-pointer">
                <div v-for="task in tasks" :key="task.id" 
                     class="group bg-slate-800/50 border border-slate-700/40 hover:border-indigo-500/50 hover:shadow-lg hover:shadow-indigo-500/10 rounded-2xl p-4 sm:p-5 transition-all duration-300 relative overflow-hidden flex items-center hover:-translate-y-0.5"
                     :class="task.completed ? 'opacity-40 bg-slate-900/60 border-slate-800/50' : ''">
                    
                    <div class="absolute left-0 top-0 bottom-0 w-1.5" :class="getPriorityColor(task.priority)"></div>
                    
                    <div class="relative flex items-center justify-center mr-4 ml-1">
                        <input type="checkbox" :checked="task.completed" @change="$emit('toggle-task', task.id)" 
                               class="peer w-6 h-6 cursor-pointer opacity-0 absolute z-10">
                        <div class="w-6 h-6 rounded-md border-2 border-slate-600 peer-checked:bg-indigo-500 peer-checked:border-indigo-500 transition-colors duration-200 flex items-center justify-center shadow-inner">
                            <svg class="w-4 h-4 text-white opacity-0 peer-checked:opacity-100 transition-opacity duration-200" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M5 13l4 4L19 7"></path></svg>
                        </div>
                    </div>
                    
                    <div class="flex justify-between items-center w-full min-w-0">
                        <div class="min-w-0 pr-4">
                            <h3 class="font-bold text-lg truncate transition-all duration-300" 
                                :class="task.completed ? 'line-through text-slate-500 font-medium' : 'text-slate-100'" 
                                :title="task.title">{{ task.title }}</h3>
                            
                            <div class="flex flex-wrap items-center gap-2 mt-2">
                                <span class="flex items-center bg-slate-900/50 px-2.5 py-1 rounded-md text-xs font-bold text-slate-400 border border-slate-700/50 shadow-sm">
                                    <svg class="w-3.5 h-3.5 mr-1 text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                                    {{ task.duration }}m
                                </span>
                                <span v-if="task.deadline" class="flex items-center bg-rose-500/10 px-2.5 py-1 rounded-md text-xs font-bold text-rose-400 border border-rose-500/20 shadow-sm">
                                    <svg class="w-3.5 h-3.5 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"></path></svg>
                                    {{ formatDeadline(task.deadline) }}
                                </span>
                            </div>
                        </div>
                        <button @click="$emit('delete-task', task.id)" class="text-slate-500 hover:text-red-400 hover:bg-red-500/10 border border-transparent hover:border-red-500/20 p-2.5 rounded-xl transition-all duration-200 flex-shrink-0" title="Delete Task">
                            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path></svg>
                        </button>
                    </div>
                </div>
            </div>
        </div>
    `,
    methods: {
        getPriorityColor(priority) {
            switch(priority.toLowerCase()) {
                case 'high': return 'bg-gradient-to-b from-rose-500 to-rose-600';
                case 'medium': return 'bg-gradient-to-b from-amber-500 to-amber-600';
                case 'low': return 'bg-gradient-to-b from-emerald-500 to-emerald-600';
                default: return 'bg-slate-600';
            }
        },
        formatDeadline(dt) {
            if(!dt) return '';
            const date = new Date(dt);
            if(isNaN(date)) return dt;
            const options = { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' };
            return date.toLocaleDateString(undefined, options);
        }
    }
}
