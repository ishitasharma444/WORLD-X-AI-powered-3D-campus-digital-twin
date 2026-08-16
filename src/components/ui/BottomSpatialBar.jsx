import React from 'react';
import { useCampus } from '../../context/CampusContext';
import { Layers, Eye, Compass, Sun, Moon, RotateCcw } from 'lucide-react';

export const BottomSpatialBar = () => {
  const { 
    setCameraTarget, 
    xrayMode, setXrayMode, 
    activeFloorLevel, setActiveFloorLevel,
    timeOfDay, setTimeOfDay
  } = useCampus();

  const presets = [
    { label: 'OVERVIEW', target: { position: [120, 90, 140], lookAt: [0, 0, 0], fov: 45 } },
    { label: 'ACADEMIC BLOCK', target: { position: [40, 30, 45], lookAt: [0, 10, 0], fov: 35 } },
    { label: 'LIBRARY DOME', target: { position: [85, 30, -10], lookAt: [50, 10, -35], fov: 35 } },
    { label: 'MAIN GATE 1', target: { position: [0, 20, 150], lookAt: [0, 0, 110], fov: 35 } },
  ];

  const floors = [
    { label: 'ALL', value: null },
    { label: 'F4', value: 4 },
    { label: 'F3', value: 3 },
    { label: 'F2', value: 2 },
    { label: 'F1', value: 1 },
    { label: 'B1', value: -1 },
  ];

  return (
    <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 z-20 font-mono select-none">
      <div className="px-5 py-2.5 rounded-2xl glass-panel border border-red-500/30 shadow-2xl flex items-center space-x-6 backdrop-blur-xl">
        
        {/* FLOOR CUTAWAY SELECTOR (Image 1 & 3 visual reference) */}
        <div className="flex items-center space-x-1.5 border-r border-slate-800 pr-5">
          <Layers className="w-4 h-4 text-cyan-400 mr-1" />
          <span className="text-[10px] text-slate-400 font-bold uppercase mr-1">FLOOR:</span>
          {floors.map((f) => (
            <button
              key={f.label}
              onClick={() => { setActiveFloorLevel(f.value); setXrayMode(true); }}
              className={`px-2 py-1 rounded text-xs transition-colors ${
                activeFloorLevel === f.value
                  ? 'bg-cyan-950 text-cyan-300 border border-cyan-500 font-bold shadow-hud-cyan'
                  : 'bg-slate-900/80 text-slate-400 hover:text-white border border-slate-800'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>

        {/* PRESET CAMERA ANGLES */}
        <div className="flex items-center space-x-1.5 border-r border-slate-800 pr-5">
          <Compass className="w-4 h-4 text-red-400 mr-1" />
          {presets.map((p) => (
            <button
              key={p.label}
              onClick={() => setCameraTarget(p.target)}
              className="px-2.5 py-1 rounded bg-slate-900/80 hover:bg-red-950/70 border border-slate-800 hover:border-red-500/40 text-slate-300 hover:text-white text-xs font-bold transition-all"
            >
              {p.label}
            </button>
          ))}
        </div>

        {/* X-RAY HOLOGRAPHIC MESH TOGGLE */}
        <button
          onClick={() => setXrayMode(!xrayMode)}
          className={`px-3 py-1.5 rounded-lg border text-xs font-bold flex items-center space-x-2 transition-all ${
            xrayMode
              ? 'bg-cyan-950 text-cyan-300 border-cyan-500 shadow-hud-cyan'
              : 'bg-slate-900 text-slate-400 border-slate-800 hover:text-white'
          }`}
        >
          <Eye className="w-3.5 h-3.5 text-cyan-400" />
          <span>{xrayMode ? 'X-RAY ON' : 'X-RAY OFF'}</span>
        </button>
      </div>
    </div>
  );
};
