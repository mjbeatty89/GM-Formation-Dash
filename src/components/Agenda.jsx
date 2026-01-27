import React from 'react';

const Agenda = () => {
  return (
    <div className="flex flex-col gap-3">
      <div className="flex items-center justify-between px-1">
        <h3 className="text-white text-lg font-bold">Today's Agenda</h3>
        <div className="flex gap-2">
          <button className="flex items-center justify-center size-6 rounded text-[#92a4c9] hover:bg-[#2a3449] hover:text-white transition-colors">
            <span className="material-symbols-outlined text-[20px]">add</span>
          </button>
        </div>
      </div>
      <div className="bg-[#1e2433] border border-[#2a3449] rounded-xl p-4 shadow-lg shadow-black/20 flex flex-col gap-3">
        <div className="group relative flex items-start gap-3 p-3 rounded-lg bg-[#111722]/60 border border-[#2a3449] hover:border-accent-danger/40 hover:bg-[#111722] transition-all cursor-pointer">
          <div className="absolute left-0 top-3 bottom-3 w-0.5 bg-accent-danger rounded-r shadow-[0_0_8px_rgba(239,68,68,0.5)]"></div>
          <div className="pl-2 flex-1 min-w-0">
            <div className="flex items-center justify-between mb-1">
              <span className="text-white text-sm font-bold truncate">Sensor Calibration</span>
              <span className="text-[10px] font-bold text-accent-danger uppercase bg-accent-danger/10 px-1.5 py-0.5 rounded border border-accent-danger/20">Critical</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-[#92a4c9] text-xs flex items-center gap-1.5">
                <span className="material-symbols-outlined text-[14px]">schedule</span> 09:00 AM
              </span>
              <span className="text-[#586580] text-[10px]">Sector 4</span>
            </div>
          </div>
        </div>
        <div className="group relative flex items-start gap-3 p-3 rounded-lg bg-[#111722]/60 border border-[#2a3449] hover:border-primary/40 hover:bg-[#111722] transition-all cursor-pointer">
          <div className="absolute left-0 top-3 bottom-3 w-0.5 bg-primary rounded-r"></div>
          <div className="pl-2 flex-1 min-w-0">
            <div className="flex items-center justify-between mb-1">
              <span className="text-white text-sm font-bold truncate">Slurry Mix Analysis</span>
              <span className="text-[10px] font-bold text-primary uppercase bg-primary/10 px-1.5 py-0.5 rounded border border-primary/20">Normal</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-[#92a4c9] text-xs flex items-center gap-1.5">
                <span className="material-symbols-outlined text-[14px]">schedule</span> 11:30 AM
              </span>
              <span className="text-[#586580] text-[10px]">Lab B</span>
            </div>
          </div>
        </div>
        <div className="group relative flex items-start gap-3 p-3 rounded-lg bg-[#111722]/60 border border-[#2a3449] hover:border-accent-warning/40 hover:bg-[#111722] transition-all cursor-pointer">
          <div className="absolute left-0 top-3 bottom-3 w-0.5 bg-accent-warning rounded-r"></div>
          <div className="pl-2 flex-1 min-w-0">
            <div className="flex items-center justify-between mb-1">
              <span className="text-white text-sm font-bold truncate">Equipment Maint.</span>
              <span className="text-[10px] font-bold text-accent-warning uppercase bg-accent-warning/10 px-1.5 py-0.5 rounded border border-accent-warning/20">High</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-[#92a4c9] text-xs flex items-center gap-1.5">
                <span className="material-symbols-outlined text-[14px]">schedule</span> 02:00 PM
              </span>
              <span className="text-[#586580] text-[10px]">Unit 22</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Agenda;
