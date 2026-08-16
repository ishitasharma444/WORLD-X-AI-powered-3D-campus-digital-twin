import React from 'react';
import { Html } from '@react-three/drei';

export const SpatialTextMarker = ({ position, title, subtitle, status, type = 'building', onClick, selected }) => {
  const getStatusBg = () => {
    if (status === 'Emergency' || status === 'Critical') return 'bg-red-950/90 text-red-400 border-red-500/50 shadow-hud-red';
    if (status === 'Closed' || status === 'Blocked') return 'bg-amber-950/90 text-amber-400 border-amber-500/50 shadow-hud-amber';
    if (status === 'Maintenance') return 'bg-amber-950/90 text-amber-300 border-amber-500/50';
    return 'bg-slate-950/80 text-cyan-300 border-cyan-500/40 shadow-hud-cyan';
  };

  return (
    <Html position={position} center distanceFactor={120} zIndexRange={[100, 0]}>
      <div 
        onClick={onClick}
        className={`cursor-pointer transition-all duration-300 transform hover:scale-105 select-none ${
          selected ? 'scale-110 ring-2 ring-cyan-400 ring-offset-2 ring-offset-slate-950' : ''
        }`}
      >
        <div className={`px-2.5 py-1 rounded-md border backdrop-blur-md text-xs font-mono flex items-center space-x-2 ${getStatusBg()}`}>
          <div className="w-2 h-2 rounded-full bg-cyan-400 animate-ping" />
          <div>
            <div className="font-bold tracking-wide uppercase text-[11px] whitespace-nowrap">{title}</div>
            {subtitle && <div className="text-[9px] opacity-80 whitespace-nowrap">{subtitle}</div>}
          </div>
        </div>
        {/* HUD Anchor Stem Line */}
        <div className="w-px h-6 bg-gradient-to-b from-cyan-400/80 to-transparent mx-auto" />
      </div>
    </Html>
  );
};
