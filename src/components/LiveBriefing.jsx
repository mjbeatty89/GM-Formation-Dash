import React from 'react';

const LiveBriefing = () => {
  return (
    <div className="flex flex-col gap-3">
      <div className="flex items-center justify-between px-1">
        <div className="flex items-center gap-3">
          <h3 className="text-white text-lg font-bold">Live AI Briefing</h3>
          <span className="flex relative h-3 w-3">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
            <span className="relative inline-flex rounded-full h-3 w-3 bg-primary"></span>
          </span>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-[#92a4c9] text-xs font-mono uppercase tracking-wider">Listening</span>
          <div className="flex gap-0.5 items-end h-4">
            <div className="w-1 bg-accent-teal/60 animate-[pulse_1s_ease-in-out_infinite] h-2"></div>
            <div className="w-1 bg-accent-teal/80 animate-[pulse_1.2s_ease-in-out_infinite] h-4"></div>
            <div className="w-1 bg-accent-teal/60 animate-[pulse_0.8s_ease-in-out_infinite] h-3"></div>
          </div>
        </div>
      </div>
      <div className="bg-[#1e2433] border border-[#2a3449] rounded-xl p-5 shadow-lg shadow-black/20 flex flex-col gap-4 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl -z-10 translate-x-1/2 -translate-y-1/2 pointer-events-none"></div>
        <div className="p-4 bg-[#111722]/60 rounded-lg border border-[#2a3449] relative">
          <div className="absolute -left-[1px] top-4 bottom-4 w-1 bg-gradient-to-b from-primary to-accent-cyan rounded-r"></div>
          <span className="text-[#586580] text-[10px] font-bold uppercase tracking-wider mb-2 block flex items-center gap-2">
            <span className="material-symbols-outlined text-sm">topic</span> Current Context
          </span>
          <p className="text-white text-sm leading-relaxed">
            Team is currently discussing <span className="text-accent-cyan font-medium">Unit 402-A calibration drift</span> and its impact on the BCDC installation timeline. Preliminary consensus suggests a sensor anomaly rather than a mechanical failure.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-3 bg-primary/10 border border-primary/20 rounded-lg flex flex-col gap-2">
            <div className="flex items-center gap-2">
              <span className="material-symbols-outlined text-primary text-sm">insights</span>
              <span className="text-primary text-xs font-bold uppercase">Key Observation</span>
            </div>
            <p className="text-white text-xs leading-normal">Pressure variance in Sector 4 correlates directly with slurry intake velocity spikes.</p>
          </div>
          <div className="p-3 bg-accent-teal/10 border border-accent-teal/20 rounded-lg flex flex-col gap-2">
            <div className="flex items-center gap-2">
              <span className="material-symbols-outlined text-accent-teal text-sm">check_circle</span>
              <span className="text-accent-teal text-xs font-bold uppercase">Action Item</span>
            </div>
            <p className="text-white text-xs leading-normal">Approved: Initiate auxiliary power reroute to stabilize sensor array voltage.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LiveBriefing;
