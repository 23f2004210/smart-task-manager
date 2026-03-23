import DashboardView from './views/DashboardView.js';

const { createApp } = Vue;

const app = createApp({
    components: {
        DashboardView
    },
    template: `
        <div class="relative min-h-screen bg-slate-950 text-slate-200 overflow-hidden font-sans selection:bg-indigo-500/30">

            <div class="relative z-10 w-full flex flex-col min-h-screen">
                <!-- Modern Header -->
                <header class="bg-slate-900/50 backdrop-blur-xl border-b border-white/5 sticky top-0 z-[50]">
                    <div class="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
                        <div class="flex justify-between items-center h-20">
                            <a href="index.html" class="flex items-center gap-4 cursor-pointer group">
                                <div class="w-12 h-12 bg-gradient-to-tr from-indigo-500 to-purple-600 rounded-2xl flex items-center justify-center transform group-hover:rotate-[15deg] group-hover:scale-105 transition-all duration-300 shadow-lg shadow-indigo-500/30 border border-white/10">
                                    <svg class="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                                    </svg>
                                </div>
                                <div>
                                    <span class="font-extrabold text-2xl tracking-tight text-white leading-tight">SmartApp</span>
                                    <div class="text-[10px] font-bold uppercase tracking-[0.2em] text-indigo-400">Scheduler</div>
                                </div>
                            </a>
                        </div>
                    </div>
                </header>

                <!-- Main Content -->
                <main class="flex-grow w-full max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 mt-10 mb-20 relative">
                    <DashboardView />
                </main>
            </div>
        </div>
    `
});

app.mount('#app');
