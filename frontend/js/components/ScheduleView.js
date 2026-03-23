export default {
    props: ['schedule'],
    template: `
        <div class="bg-slate-900/40 backdrop-blur-xl p-6 md:p-10 rounded-[2.5rem] shadow-2xl shadow-slate-950/50 border border-white/10 min-h-[600px] flex flex-col relative overflow-hidden transition-colors duration-500">
            
            <div class="flex flex-col sm:flex-row sm:justify-between sm:items-center mb-12 gap-5 border-b border-slate-700/50 pb-8 relative z-10">
                <h2 class="text-3xl font-black text-white flex items-center tracking-tight drop-shadow-sm">
                    <div class="w-14 h-14 bg-gradient-to-tr from-indigo-500 to-purple-500 rounded-2xl flex items-center justify-center mr-5 shadow-lg shadow-indigo-500/30 text-white transform -rotate-6 hover:rotate-0 transition-transform border border-indigo-400/30">
                        <svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"></path></svg>
                    </div>
                    Optimal Plan
                </h2>
                
                <div class="flex items-center gap-3 bg-slate-950/50 backdrop-blur-md p-1.5 rounded-2xl border border-slate-700 shadow-xl transition-colors duration-500">
                    <div class="flex items-center bg-slate-900 px-4 py-3 rounded-xl border border-slate-700/50 shadow-inner">
                        <label class="text-sm text-slate-400 font-bold tracking-wide mr-3 uppercase">Start</label>
                        <input v-model="startTime" type="time" class="bg-transparent border-none outline-none text-lg font-black text-indigo-400 cursor-pointer p-0">
                    </div>
                    
                    <button @click="exportToCalendar" :disabled="schedule.length === 0" class="bg-slate-800 text-indigo-400 hover:bg-slate-700 disabled:opacity-50 font-bold py-3.5 px-5 rounded-xl shadow-inner border border-slate-600 transform hover:scale-[1.03] transition-all duration-300 flex items-center h-full group" title="Export to .ics">
                        <svg class="w-5 h-5 md:mr-2 transform group-hover:translate-y-0.5 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"></path></svg>
                        <span class="hidden md:inline">Export</span>
                    </button>

                    <button @click="generateSchedule" :disabled="loading" class="bg-indigo-600 text-white hover:bg-indigo-500 disabled:opacity-50 font-bold py-3.5 px-8 rounded-xl shadow-lg border border-indigo-400/30 transform hover:scale-[1.03] transition-all duration-300 flex items-center h-full group">
                        <span v-if="loading" class="animate-spin inline-block w-5 h-5 border-2 border-current border-t-transparent rounded-full mr-2"></span>
                        <svg v-else class="w-5 h-5 mr-2 transform group-hover:-translate-y-0.5 transition-transform" fill="currentColor" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M11.3 1.046A1 1 0 0112 2v5h4a1 1 0 01.82 1.573l-7 10A1 1 0 018 18v-5H4a1 1 0 01-.82-1.573l7-10a1 1 0 011.12-.38z" clip-rule="evenodd" /></svg>
                        Compute
                    </button>
                </div>
            </div>
            
            <div v-if="schedule.length === 0" class="flex-grow flex flex-col items-center justify-center text-center p-10 bg-slate-900/30 rounded-3xl border border-dashed border-slate-700/50 transition-colors duration-500">
                <div class="relative w-28 h-28 mb-8">
                    <div class="absolute inset-0 bg-indigo-500/20 rounded-full blur-2xl opacity-40 animate-pulse"></div>
                    <div class="relative w-full h-full bg-slate-800 rounded-full flex items-center justify-center shadow-lg border border-slate-700">
                        <svg class="w-14 h-14 text-indigo-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                    </div>
                </div>
                <h3 class="text-2xl font-black text-white mb-4 tracking-tight">Ready to plan your day?</h3>
                <p class="text-slate-400 max-w-md text-lg leading-relaxed">Add tasks on the left, set your start time, and let our algorithm craft your perfect schedule.</p>
            </div>
            
            <div v-else class="flex-grow space-y-4 relative z-10 mt-4">
                <div v-for="(slot, index) in schedule" :key="index" 
                     class="group bg-slate-800/80 p-5 rounded-2xl border border-slate-700/50 shadow-md hover:shadow-lg hover:shadow-indigo-500/10 transition-all duration-300 relative overflow-hidden flex flex-col sm:flex-row items-start sm:items-center gap-4 sm:gap-6 hover:border-indigo-500/50 hover:-translate-y-0.5">
                    
                    <div class="absolute left-0 top-0 bottom-0 w-1.5" :class="getPriorityColor(slot.task.priority)"></div>
                    
                    <div class="flex items-center gap-4 sm:border-r border-slate-700 sm:pr-6 py-1 shrink-0 ml-1 mt-1 sm:mt-0">
                        <div class="w-10 h-10 rounded-full bg-slate-900 flex items-center justify-center text-slate-400 font-bold text-sm shrink-0 border border-slate-700/50">
                            #{{ index + 1 }}
                        </div>
                        <div class="flex flex-col items-start justify-center">
                            <span class="text-lg font-black text-indigo-400 leading-none">{{ slot.start_time }}</span>
                            <span class="text-[10px] font-bold text-slate-500 uppercase tracking-widest mt-1 mb-1">to</span>
                            <span class="text-lg font-bold text-slate-300 leading-none">{{ slot.end_time }}</span>
                        </div>
                    </div>
                    
                    <div class="flex-grow py-1 min-w-0 w-full">
                        <div class="flex justify-between items-start mb-2">
                            <h4 class="font-black text-white text-xl truncate pr-4">{{ slot.task.title }}</h4>
                            <span class="px-2.5 py-1 rounded-md text-xs font-black uppercase tracking-widest border shrink-0 shadow-sm" :class="getPriorityBadge(slot.task.priority)">
                                {{ slot.task.priority }}
                            </span>
                        </div>
                        
                        <div class="flex items-center gap-3 mt-3">
                            <span class="flex items-center text-slate-400 font-bold text-sm bg-slate-900/50 px-3 py-1.5 rounded-lg border border-slate-700/50 shadow-inner">
                                <svg class="w-4 h-4 mr-1.5 text-indigo-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                                {{ slot.task.duration }} mins
                            </span>
                        </div>
                    </div>
                </div>
                
                <div class="pt-6 flex justify-center">
                    <div class="bg-indigo-500/10 text-indigo-400 px-6 py-2.5 rounded-full font-bold text-sm shadow-sm border border-indigo-500/20 flex items-center">
                        <svg class="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M5 13l4 4L19 7"></path></svg>
                        All Scheduled Tasks Completed
                    </div>
                </div>
            </div>
        </div>
    `,
    data() {
        return {
            startTime: '09:00',
            loading: false
        }
    },
    methods: {
        async generateSchedule() {
            this.loading = true;
            try {
                this.$emit('generate', this.startTime);
            } finally {
                setTimeout(() => { this.loading = false; }, 400);
            }
        },
        exportToCalendar() {
            window.location.href = '/api/schedule/export?start_time=' + this.startTime;
        },
        getPriorityColor(priority) {
            switch(priority.toLowerCase()) {
                case 'high': return 'bg-gradient-to-r from-rose-600 to-rose-500';
                case 'medium': return 'bg-gradient-to-r from-amber-600 to-amber-500';
                case 'low': return 'bg-gradient-to-r from-emerald-600 to-emerald-500';
                default: return 'bg-slate-600';
            }
        },
        getPriorityBadge(priority) {
            switch(priority.toLowerCase()) {
                case 'high': return 'bg-rose-500/10 text-rose-400 border-rose-500/30';
                case 'medium': return 'bg-amber-500/10 text-amber-400 border-amber-500/30';
                case 'low': return 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30';
                default: return 'bg-slate-800 text-slate-400 border-slate-700';
            }
        }
    }
}
