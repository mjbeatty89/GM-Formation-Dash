import React from 'react';

const Studies = () => {
  return (
    <div className="flex flex-col gap-3 flex-1">
      <div className="flex items-center justify-between px-1">
        <h3 className="text-white text-lg font-bold">Ongoing Studies</h3>
        <button className="text-primary text-sm font-medium hover:text-primary/80">View All</button>
      </div>
      <div className="bg-[#1e2433] border border-[#2a3449] rounded-xl overflow-hidden shadow-lg shadow-black/20 h-[380px] flex flex-col">
        <div className="overflow-y-auto overflow-x-auto h-full w-full">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-[#111722]/50 border-b border-[#2a3449] sticky top-0 backdrop-blur z-10">
                <th className="px-4 py-3 text-xs font-semibold text-[#92a4c9] uppercase tracking-wider">ID</th>
                <th className="px-4 py-3 text-xs font-semibold text-[#92a4c9] uppercase tracking-wider">Status</th>
                <th className="px-4 py-3 text-xs font-semibold text-[#92a4c9] uppercase tracking-wider text-right">Trend</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#2a3449]">
              <tr className="hover:bg-[#2a3449]/30 transition-colors group cursor-pointer">
                <td className="px-4 py-3">
                  <div className="flex flex-col">
                    <span className="text-white font-medium text-sm">402-A</span>
                    <span className="text-[#586580] text-xs">Standard</span>
                  </div>
                </td>
                <td className="px-4 py-3">
                  <span className="inline-flex items-center px-2 py-1 rounded text-xs font-medium bg-primary/20 text-blue-400 border border-primary/20">
                    Active
                  </span>
                </td>
                <td className="px-4 py-3 text-right">
                  <svg className="w-16 h-8 inline-block text-accent-cyan" fill="none" viewBox="0 0 64 32" xmlns="http://www.w3.org/2000/svg">
                    <path d="M0 28L10 20L20 24L30 10L40 16L50 4L64 12" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path>
                  </svg>
                </td>
              </tr>
              <tr className="hover:bg-[#2a3449]/30 transition-colors group cursor-pointer">
                <td className="px-4 py-3">
                  <div className="flex flex-col">
                    <span className="text-white font-medium text-sm">99-B</span>
                    <span className="text-[#586580] text-xs">High-Vis</span>
                  </div>
                </td>
                <td className="px-4 py-3">
                  <span className="inline-flex items-center px-2 py-1 rounded text-xs font-medium bg-accent-warning/20 text-amber-400 border border-accent-warning/20">
                    On Hold
                  </span>
                </td>
                <td className="px-4 py-3 text-right">
                  <svg className="w-16 h-8 inline-block text-gray-500" fill="none" viewBox="0 0 64 32" xmlns="http://www.w3.org/2000/svg">
                    <path d="M0 16L12 16L24 16L36 16L48 16L64 16" stroke="currentColor" strokeDasharray="4 4" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path>
                  </svg>
                </td>
              </tr>
              <tr className="hover:bg-[#2a3449]/30 transition-colors group cursor-pointer">
                <td className="px-4 py-3">
                  <div className="flex flex-col">
                    <span className="text-white font-medium text-sm">105-C</span>
                    <span className="text-[#586580] text-xs">Legacy</span>
                  </div>
                </td>
                <td className="px-4 py-3">
                  <span className="inline-flex items-center px-2 py-1 rounded text-xs font-medium bg-emerald-500/20 text-emerald-400 border border-emerald-500/20">
                    Complete
                  </span>
                </td>
                <td className="px-4 py-3 text-right">
                  <svg className="w-16 h-8 inline-block text-emerald-500" fill="none" viewBox="0 0 64 32" xmlns="http://www.w3.org/2000/svg">
                    <path d="M0 24L15 24L30 14L45 18L64 6" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path>
                  </svg>
                </td>
              </tr>
              <tr className="hover:bg-[#2a3449]/30 transition-colors group cursor-pointer">
                <td className="px-4 py-3">
                  <div className="flex flex-col">
                    <span className="text-white font-medium text-sm">220-X</span>
                    <span className="text-[#586580] text-xs">Exp-V2</span>
                  </div>
                </td>
                <td className="px-4 py-3">
                  <span className="inline-flex items-center px-2 py-1 rounded text-xs font-medium bg-primary/20 text-blue-400 border border-primary/20">
                    Active
                  </span>
                </td>
                <td className="px-4 py-3 text-right">
                  <svg className="w-16 h-8 inline-block text-accent-cyan" fill="none" viewBox="0 0 64 32" xmlns="http://www.w3.org/2000/svg">
                    <path d="M0 20L10 24L25 15L40 20L64 5" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path>
                  </svg>
                </td>
              </tr>
              <tr className="hover:bg-[#2a3449]/30 transition-colors group cursor-pointer">
                <td className="px-4 py-3">
                  <div className="flex flex-col">
                    <span className="text-white font-medium text-sm">310-Z</span>
                    <span className="text-[#586580] text-xs">Gen-3</span>
                  </div>
                </td>
                <td className="px-4 py-3">
                  <span className="inline-flex items-center px-2 py-1 rounded text-xs font-medium bg-primary/20 text-blue-400 border border-primary/20">
                    Active
                  </span>
                </td>
                <td className="px-4 py-3 text-right">
                  <svg className="w-16 h-8 inline-block text-accent-cyan" fill="none" viewBox="0 0 64 32" xmlns="http://www.w3.org/2000/svg">
                    <path d="M0 28L15 26L30 18L45 22L64 10" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path>
                  </svg>
                </td>
              </tr>
              <tr className="hover:bg-[#2a3449]/30 transition-colors group cursor-pointer">
                <td className="px-4 py-3">
                  <div className="flex flex-col">
                    <span className="text-white font-medium text-sm">450-D</span>
                    <span className="text-[#586580] text-xs">Experimental</span>
                  </div>
                </td>
                <td className="px-4 py-3">
                  <span className="inline-flex items-center px-2 py-1 rounded text-xs font-medium bg-primary/20 text-blue-400 border border-primary/20">
                    Active
                  </span>
                </td>
                <td className="px-4 py-3 text-right">
                  <svg className="w-16 h-8 inline-block text-accent-cyan" fill="none" viewBox="0 0 64 32" xmlns="http://www.w3.org/2000/svg">
                    <path d="M0 15L15 12L30 20L45 15L64 8" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path>
                  </svg>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Studies;
