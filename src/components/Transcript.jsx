import React from 'react';

const Transcript = () => {
  return (
    <div className="flex flex-col gap-3 flex-1 min-h-[400px]">
      <div className="flex items-center justify-between px-1">
        <h3 className="text-white text-lg font-bold">Real-time Transcript</h3>
        <div className="flex items-center gap-2 bg-[#2a3449] px-2 py-1 rounded-md">
          <span className="material-symbols-outlined text-[#92a4c9] text-sm">group</span>
          <span className="text-white text-xs font-medium">3 Active</span>
        </div>
      </div>
      <div className="bg-[#1e2433] border border-[#2a3449] rounded-xl overflow-hidden flex-1 shadow-lg shadow-black/20 flex flex-col">
        <div className="flex-1 overflow-y-auto p-4 space-y-5 bg-[#1e2433]">
          <div className="flex gap-4 group">
            <div className="size-8 rounded-full bg-[#2a3449] flex items-center justify-center text-xs font-bold text-white shrink-0 border border-[#2a3449] group-hover:border-primary/50 transition-colors">JD</div>
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-1">
                <span className="text-white text-xs font-bold">J. Doe (Lead)</span>
                <span className="text-[#586580] text-[10px]">10:42:15 AM</span>
              </div>
              <p className="text-[#92a4c9] text-sm leading-relaxed">Can we pull up the latest trend analysis for the slurry mix? I want to verify the viscosity numbers.</p>
            </div>
          </div>
          <div className="flex gap-4 group">
            <div className="size-8 rounded-full bg-gradient-to-br from-primary to-accent-cyan flex items-center justify-center text-white shrink-0 shadow-[0_0_10px_rgba(19,91,236,0.5)]">
              <span className="material-symbols-outlined text-sm">smart_toy</span>
            </div>
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-1">
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent-cyan text-xs font-bold">Wallace AI</span>
                <span className="text-[#586580] text-[10px]">10:42:18 AM</span>
              </div>
              <div className="bg-[#111722]/80 p-3 rounded-lg rounded-tl-none border border-primary/30 inline-block max-w-[90%]">
                <p className="text-white text-sm">Analyzing... I've isolated the trend data for Slurry Mix B. Displaying the viscosity variance chart on the main viewport now.</p>
              </div>
            </div>
          </div>
          <div className="flex gap-4 group">
            <div className="size-8 rounded-full bg-[#2a3449] flex items-center justify-center text-xs font-bold text-white shrink-0 border border-[#2a3449] group-hover:border-accent-cyan/50 transition-colors">AS</div>
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-1">
                <span className="text-white text-xs font-bold">A. Smith (Eng)</span>
                <span className="text-[#586580] text-[10px]">10:43:05 AM</span>
              </div>
              <p className="text-[#92a4c9] text-sm leading-relaxed">That spike at 08:00 is concerning. It looks like a sensor calibration error rather than actual pressure buildup.</p>
            </div>
          </div>
          <div className="flex gap-4 opacity-60">
            <div className="size-8 rounded-full bg-[#2a3449] flex items-center justify-center text-xs font-bold text-white shrink-0 border border-[#2a3449]">JD</div>
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-1">
                <span className="text-white text-xs font-bold">J. Doe (Lead)</span>
                <span className="text-[#586580] text-[10px]">10:43:22 AM</span>
              </div>
              <p className="text-[#92a4c9] text-sm leading-relaxed">Agreed. Let's mark that for review. AI, log a ticket for the sensor team.</p>
            </div>
          </div>
        </div>
        <div className="p-3 border-t border-[#2a3449] bg-[#111722]/80 backdrop-blur flex items-center gap-3">
          <button className="flex items-center justify-center size-9 rounded-full bg-accent-danger/10 text-accent-danger border border-accent-danger/20 hover:bg-accent-danger/20 transition-all">
            <span className="material-symbols-outlined text-lg">mic</span>
          </button>
          <div className="h-8 flex-1 flex items-center gap-1 px-2">
            <div className="w-1 h-3 bg-accent-danger/40 rounded-full animate-[pulse_0.5s_ease-in-out_infinite]"></div>
            <div className="w-1 h-5 bg-accent-danger/60 rounded-full animate-[pulse_0.7s_ease-in-out_infinite_0.1s]"></div>
            <div className="w-1 h-4 bg-accent-danger/40 rounded-full animate-[pulse_0.6s_ease-in-out_infinite_0.2s]"></div>
            <div className="w-1 h-6 bg-accent-danger/80 rounded-full animate-[pulse_0.8s_ease-in-out_infinite_0.3s]"></div>
            <div className="w-1 h-3 bg-accent-danger/40 rounded-full animate-[pulse_0.5s_ease-in-out_infinite_0.4s]"></div>
            <div className="w-1 h-5 bg-accent-danger/60 rounded-full animate-[pulse_0.7s_ease-in-out_infinite_0.5s]"></div>
            <div className="w-1 h-2 bg-accent-danger/30 rounded-full animate-[pulse_0.4s_ease-in-out_infinite_0.6s]"></div>
          </div>
          <button className="text-xs text-[#92a4c9] hover:text-white px-2 py-1 rounded bg-[#2a3449] hover:bg-[#324467] transition-colors">
            End Session
          </button>
        </div>
      </div>
    </div>
  );
};

export default Transcript;
