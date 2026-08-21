import React from 'react';
import { Html } from '@react-three/drei';
import { useCampus } from '../../context/CampusContext';
import { Flame, ChevronRight } from 'lucide-react';

export const SpatialIncidentCallout = ({ incident }) => {
  const { setActiveMode } = useCampus();

  if (!incident || !incident.active) return null;

  const targetPos = incident.worldPosition || incident.position || [0, 14, 0];

  return (
    <Html position={[targetPos[0] + 16, targetPos[1] + 4, targetPos[2]]} center distanceFactor={85}>
      <div className="w-56 p-3 rounded-2xl glass-panel border border-red-500/80 bg-slate-950/95 font-mono text-xs text-white shadow-hud-red select-none space-y-2">
        {/* CALLOUT HEADER */}
        <div className="flex items-center justify-between pb-1.5 border-b border-red-900/60">
          <div className="flex items-center space-x-1.5 text-red-400 font-bold text-xs">
            <Flame className="w-4 h-4 animate-bounce" />
            <span>FIRE INCIDENT</span>
          </div>
          <span className="px-1.5 py-0.2 rounded text-[8px] font-bold bg-red-600 text-white animate-pulse">
            LIVE
          </span>
        </div>

        {/* INCIDENT DETAILS FIELDS */}
        <div className="space-y-1 text-[10px] text-slate-300">
          <div className="flex justify-between">
            <span className="text-slate-400">Location</span>
            <span className="font-bold text-white text-right max-w-[120px] truncate">{incident.locationName || 'Selected Location'}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-slate-400">Floor</span>
            <span className="font-bold text-cyan-400">{incident.floorId ? `${incident.floorId}${incident.floorId === 1 ? 'st' : incident.floorId === 2 ? 'nd' : incident.floorId === 3 ? 'rd' : 'th'} Floor` : 'Ground'}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-slate-400">Intensity</span>
            <span className="font-bold text-amber-400">🔥 {incident.severity || 'High'}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-slate-400">Status</span>
            <span className="font-bold text-red-400">Active</span>
          </div>
          <div className="flex justify-between">
            <span className="text-slate-400">Coords</span>
            <span className="font-bold text-cyan-300">x{targetPos[0].toFixed(1)} z{targetPos[2].toFixed(1)}</span>
          </div>
        </div>

        {/* VIEW DETAILS BUTTON */}
        <button
          onClick={() => setActiveMode('emergency')}
          className="w-full py-1.5 rounded-lg bg-red-950 hover:bg-red-900 border border-red-500/60 text-red-300 font-bold text-[10px] flex items-center justify-center space-x-1 transition-all"
        >
          <span>View Details</span>
          <ChevronRight className="w-3 h-3 text-red-400" />
        </button>
      </div>
    </Html>
  );
};
