import React from 'react';
import { useCampus } from '../../context/CampusContext';
import { ChevronRight, Users, Car, AlertTriangle, Sun } from 'lucide-react';

export const TopTelemetryOverlay = () => {
  const { selectedBuilding, selectedRoom } = useCampus();

  return (
    <div className="absolute top-20 left-80 right-96 z-10 font-mono select-none pointer-events-none flex items-center justify-between px-2">
      
      {/* BREADCRUMB LOCATION PILL (Reference Image 1!) */}
      <div className="pointer-events-auto p-1.5 rounded-xl glass-panel border border-slate-800 bg-[#0c0f17]/90 text-xs text-slate-300 flex items-center space-x-1.5 shadow-xl">
        <span className="font-bold text-cyan-400">NSUT</span>
        <ChevronRight className="w-3.5 h-3.5 text-slate-500" />
        <span className="font-bold text-white">{selectedBuilding?.name || 'Main Academic Block'}</span>
        <ChevronRight className="w-3.5 h-3.5 text-slate-500" />
        <span>Floor 3</span>
        <ChevronRight className="w-3.5 h-3.5 text-slate-500" />
        <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-red-950 text-red-300 border border-red-500/40">
          {selectedRoom?.name || 'Room 304'}
        </span>
      </div>

      {/* RIGHT TELEMETRY PILLS */}
      <div className="pointer-events-auto flex items-center space-x-2 text-xs">
        {/* Population */}
        <div className="p-1.5 px-3 rounded-xl glass-panel border border-slate-800 bg-[#0c0f17]/90 flex items-center space-x-2 text-slate-300 shadow-xl">
          <span className="text-[10px] text-slate-400">Population</span>
          <span className="font-bold text-white">3,742</span>
        </div>

        {/* Vehicles */}
        <div className="p-1.5 px-3 rounded-xl glass-panel border border-slate-800 bg-[#0c0f17]/90 flex items-center space-x-2 text-slate-300 shadow-xl">
          <span className="text-[10px] text-slate-400">Vehicles</span>
          <span className="font-bold text-cyan-400">678</span>
        </div>

        {/* Risk Level */}
        <div className="p-1.5 px-3 rounded-xl glass-panel border border-amber-500/40 bg-[#0c0f17]/90 flex items-center space-x-2 text-slate-300 shadow-xl">
          <span className="text-[10px] text-slate-400">Risk Level</span>
          <span className="px-2 py-0.5 rounded text-[9px] font-bold bg-amber-950 text-amber-300 border border-amber-500/40">
            MODERATE
          </span>
        </div>

        {/* Weather */}
        <div className="p-1.5 px-3 rounded-xl glass-panel border border-slate-800 bg-[#0c0f17]/90 flex items-center space-x-1.5 text-slate-300 shadow-xl">
          <span className="text-[10px] text-slate-400">Weather</span>
          <span className="font-bold text-amber-300 flex items-center space-x-1">
            <span>32°C Clear</span>
            <Sun className="w-3.5 h-3.5 text-amber-400" />
          </span>
        </div>
      </div>
    </div>
  );
};
