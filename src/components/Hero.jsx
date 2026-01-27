import React from 'react';

const Hero = () => {
  return (
    <section className="flex flex-col items-center justify-center py-6 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-primary/5 to-transparent pointer-events-none rounded-2xl"></div>
      <div className="text-center z-10 mb-6">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-bold uppercase tracking-wider mb-3">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
          </span>
          Installation Phase
        </div>
        <h1 className="text-3xl md:text-4xl font-bold text-white tracking-tight">BCDC Equipment Installation</h1>
        <p className="text-[#92a4c9] mt-2 text-sm">Target synchronization date set. Countdown to deployment.</p>
      </div>
      <div className="grid grid-cols-4 gap-4 md:gap-8 max-w-2xl w-full">
        <div className="flex flex-col items-center group">
          <div className="w-full aspect-[4/3] bg-[#1e2433] border border-[#2a3449] rounded-xl flex items-center justify-center relative overflow-hidden group-hover:border-primary/50 transition-colors shadow-lg shadow-black/20">
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-primary/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
            <span className="text-4xl md:text-6xl font-bold text-white tabular-nums tracking-tighter">14</span>
          </div>
          <span className="text-[#92a4c9] text-xs font-medium uppercase tracking-widest mt-3">Days</span>
        </div>
        <div className="flex flex-col items-center group">
          <div className="w-full aspect-[4/3] bg-[#1e2433] border border-[#2a3449] rounded-xl flex items-center justify-center relative overflow-hidden group-hover:border-primary/50 transition-colors shadow-lg shadow-black/20">
            <span className="text-4xl md:text-6xl font-bold text-white tabular-nums tracking-tighter">02</span>
          </div>
          <span className="text-[#92a4c9] text-xs font-medium uppercase tracking-widest mt-3">Hours</span>
        </div>
        <div className="flex flex-col items-center group">
          <div className="w-full aspect-[4/3] bg-[#1e2433] border border-[#2a3449] rounded-xl flex items-center justify-center relative overflow-hidden group-hover:border-primary/50 transition-colors shadow-lg shadow-black/20">
            <span className="text-4xl md:text-6xl font-bold text-white tabular-nums tracking-tighter text-primary">45</span>
          </div>
          <span className="text-[#92a4c9] text-xs font-medium uppercase tracking-widest mt-3">Minutes</span>
        </div>
        <div className="flex flex-col items-center group">
          <div className="w-full aspect-[4/3] bg-[#1e2433] border border-[#2a3449] rounded-xl flex items-center justify-center relative overflow-hidden group-hover:border-primary/50 transition-colors shadow-lg shadow-black/20">
            <span className="text-4xl md:text-6xl font-bold text-white tabular-nums tracking-tighter text-primary/80">10</span>
          </div>
          <span className="text-[#92a4c9] text-xs font-medium uppercase tracking-widest mt-3">Seconds</span>
        </div>
      </div>
    </section>
  );
};

export default Hero;
