import React from 'react';
import { useCampus } from '../../context/CampusContext';
import { Map, ChevronDown, ChevronUp, MapPin, Building, ShieldAlert } from 'lucide-react';

export const MiniCampusMap = () => {
  const { miniMapOpen, setMiniMapOpen, setCameraTarget, incident, incidents, BUILDINGS_DATA, CAMPUS_GATES } = useCampus();

  const handleFlyTo = (pos, lookAt = [0, 0, 0]) => {
    setCameraTarget({
      position: [pos[0] + 30, pos[1] + 25, pos[2] + 35],
      lookAt: pos,
      fov: 35
    });
  };

  return (
    <div className="absolute bottom-20 left-4 z-20 font-mono select-none">
      <div className="rounded-2xl glass-panel border border-cyan-500/40 shadow-2xl bg-slate-950/95 overflow-hidden transition-all duration-300">
        
        {/* MAP HEADER TOGGLE */}
        <button
          onClick={() => setMiniMapOpen(!miniMapOpen)}
          className="w-full px-3 py-2 bg-slate-900/90 border-b border-slate-800 flex items-center justify-between text-xs font-bold text-cyan-400 hover:text-white transition-colors"
        >
          <span className="flex items-center space-x-1.5">
            <Map className="w-4 h-4 text-cyan-400" />
            <span>2D CAMPUS OVERVIEW MAP</span>
          </span>
          {miniMapOpen ? <ChevronDown className="w-4 h-4" /> : <ChevronUp className="w-4 h-4" />}
        </button>

        {/* 2D MAP CANVAS CONTAINER */}
        {miniMapOpen && (
          <div className="p-3 w-64 h-56 relative bg-slate-900/90 flex flex-col justify-between">
            {/* SVG Interactive Campus Vector Schematic */}
            <svg viewBox="-120 -100 240 220" className="w-full h-44 rounded-xl bg-slate-950 border border-slate-800">
              {/* Radial Roads */}
              <circle cx="0" cy="0" r="72" fill="none" stroke="#1e293b" strokeWidth="4" />
              <line x1="0" y1="0" x2="0" y2="105" stroke="#1e293b" strokeWidth="6" />
              <line x1="0" y1="0" x2="105" y2="38" stroke="#1e293b" strokeWidth="5" />
              <line x1="0" y1="0" x2="-105" y2="-20" stroke="#1e293b" strokeWidth="5" />

              {/* Main Academic Block */}
              <rect 
                x="-30" y="-20" width="60" height="40" rx="4"
                fill="#1e293b" stroke="#00f0ff" strokeWidth="1.5"
                className="cursor-pointer hover:fill-cyan-950 transition-colors"
                onClick={() => handleFlyTo([0, 0, 0])}
              />
              <text x="0" y="4" fill="#38bdf8" fontSize="6" fontWeight="bold" textAnchor="middle">MAIN ACADEMIC</text>

              {/* Admin Block */}
              <rect 
                x="-87" y="-2" width="35" height="25" rx="3"
                fill="#1e293b" stroke="#38bdf8" strokeWidth="1"
                className="cursor-pointer hover:fill-cyan-950 transition-colors"
                onClick={() => handleFlyTo([-70, 0, 10])}
              />
              <text x="-70" y="13" fill="#94a3b8" fontSize="5" textAnchor="middle">ADMIN</text>

              {/* Central Library */}
              <circle 
                cx="50" cy="-35" r="16"
                fill="#0f172a" stroke="#00e676" strokeWidth="1"
                className="cursor-pointer hover:fill-emerald-950 transition-colors"
                onClick={() => handleFlyTo([50, 0, -35])}
              />
              <text x="50" y="-33" fill="#00e676" fontSize="5" textAnchor="middle">LIBRARY</text>

              {/* SAC Auditorium */}
              <rect 
                x="45" y="10" width="50" height="40" rx="4"
                fill="#1e293b" stroke="#ffb300" strokeWidth="1"
                className="cursor-pointer hover:fill-amber-950 transition-colors"
                onClick={() => handleFlyTo([70, 0, 30])}
              />
              <text x="70" y="32" fill="#ffb300" fontSize="5" textAnchor="middle">SAC AUDI</text>

              {/* Boys Hostel */}
              <rect 
                x="-105" y="-85" width="50" height="45" rx="3"
                fill="#111827" stroke="#29b6f6" strokeWidth="1"
                className="cursor-pointer hover:fill-sky-950 transition-colors"
                onClick={() => handleFlyTo([-80, 0, -60])}
              />
              <text x="-80" y="-60" fill="#38bdf8" fontSize="5" textAnchor="middle">HOSTEL</text>

              {/* Sports Grounds */}
              <rect 
                x="55" y="-95" width="60" height="45" rx="4"
                fill="#064e3b" stroke="#00e676" strokeWidth="1"
                className="cursor-pointer hover:fill-emerald-900 transition-colors"
                onClick={() => handleFlyTo([100, 0, -70])}
              />
              <text x="85" y="-72" fill="#00e676" fontSize="5" textAnchor="middle">SPORTS</text>

              {/* Gates */}
              <circle cx="0" cy="105" r="5" fill="#ef4444" className="cursor-pointer" onClick={() => handleFlyTo([0, 0, 110])} />
              <circle cx="105" cy="38" r="5" fill="#f59e0b" className="cursor-pointer" onClick={() => handleFlyTo([110, 0, 40])} />
              <circle cx="-105" cy="-20" r="5" fill="#10b981" className="cursor-pointer" onClick={() => handleFlyTo([-110, 0, -20])} />

              {/* ACTIVE EMERGENCY INCIDENT PINS (independent per incident) */}
              {(incidents || []).filter(i => i.active).map((inc) => {
                const p = inc.worldPosition || inc.position || [0, 0, 0];
                return (
                  <g key={inc.incidentId} transform={`translate(${p[0]}, ${p[2]})`}>
                    <circle r="8" fill="#ef4444" opacity="0.6" className="animate-ping" />
                    <circle r="4" fill="#ef4444" />
                  </g>
                );
              })}
            </svg>

            <div className="text-[9px] text-slate-400 flex items-center justify-between font-mono pt-1">
              <span>Click 2D pin to fly camera</span>
              <span className="text-cyan-400">NSUT DWARKA</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
