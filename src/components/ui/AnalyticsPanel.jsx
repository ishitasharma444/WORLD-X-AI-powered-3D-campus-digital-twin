import React from 'react';
import { useCampus } from '../../context/CampusContext';
import { BarChart3, Users, ShieldAlert, Cpu, Activity, TrendingUp, X } from 'lucide-react';

export const AnalyticsPanel = () => {
  const { setActiveMode } = useCampus();

  return (
    <div className="absolute top-20 right-4 z-20 w-96 font-mono select-none">
      <div className="p-4 rounded-2xl glass-panel border border-cyan-500/40 shadow-hud-cyan space-y-4 max-h-[calc(100vh-120px)] overflow-y-auto">
        
        {/* HEADER */}
        <div className="flex items-center justify-between pb-3 border-b border-slate-800">
          <div className="flex items-center space-x-2 text-cyan-400">
            <BarChart3 className="w-5 h-5" />
            <span className="font-bold text-white text-sm">SPATIAL ANALYTICS HUD</span>
          </div>
          <button 
            onClick={() => setActiveMode('campus')}
            className="p-1 rounded-lg hover:bg-slate-800 text-slate-400 hover:text-white"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* METRIC GAUGES (Reference Image 1) */}
        <div className="grid grid-cols-2 gap-3 text-xs">
          <div className="p-3 rounded-xl bg-slate-900/90 border border-slate-800 space-y-1">
            <div className="text-[10px] text-slate-400 uppercase font-bold">RESEARCH TEAMS</div>
            <div className="text-2xl font-extrabold text-cyan-400 font-mono">92</div>
            <div className="text-[9px] text-slate-500">25 Tech Innovators</div>
          </div>

          <div className="p-3 rounded-xl bg-slate-900/90 border border-slate-800 space-y-1">
            <div className="text-[10px] text-slate-400 uppercase font-bold">ACTIVE LABS</div>
            <div className="text-2xl font-extrabold text-emerald-400 font-mono">62</div>
            <div className="text-[9px] text-slate-500">85 Culture Teams</div>
          </div>
        </div>

        {/* SPACE UTILIZATION CHART BARS */}
        <div className="p-3.5 rounded-xl bg-slate-900/90 border border-slate-800 space-y-3">
          <div className="text-[10px] text-slate-400 uppercase font-bold flex items-center justify-between">
            <span>SPACE UTILIZATION %</span>
            <span className="text-cyan-400 font-bold">78% AVG</span>
          </div>

          {/* Progress Bars */}
          <div className="space-y-2 text-xs">
            <div>
              <div className="flex justify-between text-[10px] text-slate-300 mb-1">
                <span>Lecture Rooms Occupancy</span>
                <span className="font-bold text-cyan-400">78%</span>
              </div>
              <div className="w-full h-2 rounded-full bg-slate-950 overflow-hidden">
                <div className="h-full bg-gradient-to-r from-cyan-500 to-blue-500 rounded-full" style={{ width: '78%' }} />
              </div>
            </div>

            <div>
              <div className="flex justify-between text-[10px] text-slate-300 mb-1">
                <span>Conference Hall Usage</span>
                <span className="font-bold text-emerald-400">65%</span>
              </div>
              <div className="w-full h-2 rounded-full bg-slate-950 overflow-hidden">
                <div className="h-full bg-gradient-to-r from-emerald-500 to-teal-400 rounded-full" style={{ width: '65%' }} />
              </div>
            </div>

            <div>
              <div className="flex justify-between text-[10px] text-slate-300 mb-1">
                <span>AI Robotics Lab Load</span>
                <span className="font-bold text-amber-400">91%</span>
              </div>
              <div className="w-full h-2 rounded-full bg-slate-950 overflow-hidden">
                <div className="h-full bg-gradient-to-r from-amber-500 to-red-500 rounded-full" style={{ width: '91%' }} />
              </div>
            </div>
          </div>
        </div>

        {/* LIBRARY & DIGITIZATION METRICS (Reference Image 1 & 4) */}
        <div className="p-3.5 rounded-xl bg-slate-900/90 border border-slate-800 space-y-2">
          <div className="text-[10px] text-slate-400 uppercase font-bold">LIBRARY DIGITAL ACCESS TELEMETRY</div>
          <div className="grid grid-cols-3 gap-2 text-center text-xs">
            <div className="p-2 rounded bg-slate-950 border border-slate-800">
              <div className="text-cyan-400 font-bold text-base">91</div>
              <div className="text-[9px] text-slate-500">Today</div>
            </div>
            <div className="p-2 rounded bg-slate-950 border border-slate-800">
              <div className="text-cyan-400 font-bold text-base">564</div>
              <div className="text-[9px] text-slate-500">Weekly</div>
            </div>
            <div className="p-2 rounded bg-slate-950 border border-slate-800">
              <div className="text-cyan-400 font-bold text-base">1,844</div>
              <div className="text-[9px] text-slate-500">Total</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
