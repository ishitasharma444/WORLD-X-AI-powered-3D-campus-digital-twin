import React from 'react';
import { useCampus } from '../../context/CampusContext';
import { Layers, Users, Maximize2, ShieldCheck, AlertTriangle } from 'lucide-react';

export const RoomTooltipOverlay = () => {
  const { hoveredRoom, selectedRoom } = useCampus();
  const room = hoveredRoom || selectedRoom;

  if (!room) return null;

  return (
    <div className="fixed bottom-20 left-4 z-20 w-80 font-mono select-none pointer-events-none">
      <div className="p-3.5 rounded-2xl glass-panel border border-cyan-500/50 shadow-2xl bg-slate-950/90 text-xs space-y-2.5">
        
        {/* ROOM HEADER */}
        <div className="flex items-center justify-between pb-2 border-b border-slate-800">
          <div>
            <div className="font-bold text-white text-sm">{room.name}</div>
            <div className="text-[10px] text-cyan-400 font-mono">ID: {room.id} | Floor {room.floor}</div>
          </div>
          <span className="px-2 py-0.5 rounded text-[9px] font-bold bg-emerald-950 text-emerald-400 border border-emerald-500/30">
            {room.status || 'Operational'}
          </span>
        </div>

        {/* ROOM METRICS GRID */}
        <div className="grid grid-cols-2 gap-2 text-[11px]">
          <div className="p-2 rounded-xl bg-slate-900/80 border border-slate-800 flex items-center space-x-2">
            <Layers className="w-4 h-4 text-cyan-400 shrink-0" />
            <div>
              <div className="text-[9px] text-slate-400">TYPE</div>
              <div className="font-bold text-slate-200">{room.type}</div>
            </div>
          </div>

          <div className="p-2 rounded-xl bg-slate-900/80 border border-slate-800 flex items-center space-x-2">
            <Users className="w-4 h-4 text-amber-400 shrink-0" />
            <div>
              <div className="text-[9px] text-slate-400">CAPACITY</div>
              <div className="font-bold text-slate-200">{room.capacity} Persons</div>
            </div>
          </div>

          <div className="p-2 rounded-xl bg-slate-900/80 border border-slate-800 flex items-center space-x-2">
            <Maximize2 className="w-4 h-4 text-pink-400 shrink-0" />
            <div>
              <div className="text-[9px] text-slate-400">DIMENSIONS</div>
              <div className="font-bold text-slate-200">{room.dims || '15m × 6m × 3.5m'}</div>
            </div>
          </div>

          <div className="p-2 rounded-xl bg-slate-900/80 border border-slate-800 flex items-center space-x-2">
            <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
            <div>
              <div className="text-[9px] text-slate-400">AREA</div>
              <div className="font-bold text-slate-200">{room.area || 90} m²</div>
            </div>
          </div>
        </div>

        {/* DISCLAIMER REQUIREMENT */}
        <div className="p-2 rounded-lg bg-amber-950/40 border border-amber-500/30 text-[9px] text-amber-300 flex items-center space-x-1.5">
          <AlertTriangle className="w-3.5 h-3.5 text-amber-400 shrink-0" />
          <span>ESTIMATED DEMO GEOMETRY (Official Survey Pending)</span>
        </div>
      </div>
    </div>
  );
};
