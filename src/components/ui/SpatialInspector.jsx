import React from 'react';
import { useCampus } from '../../context/CampusContext';
import { X, Layers, Ruler, Flame, CheckCircle, Info, Eye } from 'lucide-react';

export const SpatialInspector = () => {
  const { 
    selectedBuilding, setSelectedBuilding, 
    selectedRoom, selectRoom, 
    xrayMode, setXrayMode, 
    wireframeOnly, setWireframeOnly,
    activeFloorLevel, setActiveFloorLevel,
    setMeasureActive, 
    triggerEmergency, 
    selectedTarget,
    setActiveMode 
  } = useCampus();

  if (!selectedBuilding) return null;

  const floorLevels = [
    { label: "ALL", level: null },
    { label: "GROUND", level: 1 },
    { label: "F1", level: 2 },
    { label: "F2", level: 3 },
    { label: "F3", level: 4 },
    { label: "ROOF", level: 5 }
  ];

  return (
    <div className="absolute top-20 right-4 z-20 w-84 font-mono select-none">
      <div className="p-4 rounded-2xl glass-panel border border-red-500/30 shadow-2xl space-y-4 max-h-[calc(100vh-120px)] overflow-y-auto bg-slate-950/95">
        
        {/* HEADER */}
        <div className="flex items-start justify-between pb-3 border-b border-slate-800">
          <div>
            <div className="text-[10px] text-red-400 font-bold uppercase tracking-wider">{selectedBuilding.category} BUILDING</div>
            <h2 className="text-lg font-bold text-white font-sans">{selectedBuilding.name}</h2>
            <div className="text-xs text-slate-400">{selectedBuilding.code} | {selectedBuilding.floors} Floors (G+4)</div>
          </div>
          <button 
            onClick={() => setSelectedBuilding(null)}
            className="p-1 rounded-lg hover:bg-slate-800 text-slate-400 hover:text-white"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* SPATIAL HIERARCHY FLOOR SELECTOR (Requirement 2!) */}
        <div className="space-y-1.5">
          <div className="text-[10px] text-slate-400 uppercase font-bold">SPATIAL FLOOR ISOLATOR</div>
          <div className="grid grid-cols-6 gap-1 text-[10px] font-bold">
            {floorLevels.map((fl) => (
              <button
                key={fl.label}
                onClick={() => setActiveFloorLevel(fl.level)}
                className={`py-1.5 rounded text-center border transition-all ${
                  activeFloorLevel === fl.level 
                    ? 'bg-cyan-950 text-cyan-300 border-cyan-500 shadow-hud-cyan font-bold' 
                    : 'bg-slate-900 text-slate-400 border-slate-800 hover:text-white'
                }`}
              >
                {fl.label}
              </button>
            ))}
          </div>
        </div>

        {/* GEOMETRY NOTICE DISCLAIMER (Requirement 4!) */}
        <div className="p-2.5 rounded-lg bg-amber-950/40 border border-amber-500/30 text-[10px] text-amber-300 flex items-start space-x-2">
          <Info className="w-3.5 h-3.5 shrink-0 mt-0.5" />
          <span>ESTIMATED DEMO GEOMETRY (Official Survey Data Pending)</span>
        </div>

        {/* OCCUPANCY & STATUS */}
        <div className="grid grid-cols-2 gap-3 text-xs bg-slate-900/80 p-3 rounded-xl border border-slate-800">
          <div>
            <span className="text-slate-400 block text-[10px]">OCCUPANCY RATE:</span>
            <span className="text-cyan-400 font-bold text-base">{selectedBuilding.occupancy}%</span>
          </div>
          <div>
            <span className="text-slate-400 block text-[10px]">OPERATIONAL STATE:</span>
            <span className="text-emerald-400 font-bold text-xs uppercase flex items-center space-x-1 mt-0.5">
              <CheckCircle className="w-3 h-3" />
              <span>{selectedBuilding.status}</span>
            </span>
          </div>
        </div>

        {/* X-RAY & WIREFRAME TOGGLES */}
        <div className="grid grid-cols-2 gap-2 text-xs">
          <button
            onClick={() => setXrayMode(!xrayMode)}
            className={`py-2 rounded-xl border font-bold transition-all flex items-center justify-center space-x-1 text-[11px] ${
              xrayMode
                ? 'bg-cyan-950 text-cyan-300 border-cyan-500 shadow-hud-cyan'
                : 'bg-slate-900 text-slate-300 border-slate-800 hover:bg-slate-800'
            }`}
          >
            <Layers className="w-3.5 h-3.5 text-cyan-400" />
            <span>{xrayMode ? 'X-RAY ON' : 'X-RAY CUTAWAY'}</span>
          </button>

          <button
            onClick={() => setWireframeOnly(!wireframeOnly)}
            className={`py-2 rounded-xl border font-bold transition-all flex items-center justify-center space-x-1 text-[11px] ${
              wireframeOnly
                ? 'bg-pink-950 text-pink-300 border-pink-500 shadow-lg'
                : 'bg-slate-900 text-slate-300 border-slate-800 hover:bg-slate-800'
            }`}
          >
            <Eye className="w-3.5 h-3.5 text-pink-400" />
            <span>{wireframeOnly ? 'WIREFRAME ON' : 'REALISTIC TWIN'}</span>
          </button>
        </div>

        {/* ROOMS LIST */}
        <div className="space-y-2">
          <div className="text-[10px] text-slate-400 uppercase font-bold">ROOM GEOMETRY SPECS</div>
          <div className="space-y-1.5 max-h-48 overflow-y-auto">
            {selectedBuilding.rooms.map((room) => (
              <div
                key={room.id}
                onClick={() => selectRoom(room, selectedBuilding)}
                className={`p-2.5 rounded-xl border text-xs cursor-pointer transition-colors ${
                  selectedRoom?.id === room.id
                    ? 'bg-red-950/70 border-red-500 text-white font-bold shadow-hud-red'
                    : 'bg-slate-900/60 border-slate-800 text-slate-300 hover:bg-slate-800'
                }`}
              >
                <div className="flex items-center justify-between font-bold">
                  <span>{room.name}</span>
                  <span className="text-[10px] text-cyan-400">Floor {room.floor}</span>
                </div>
                <div className="grid grid-cols-2 gap-2 text-[10px] text-slate-400 mt-1">
                  <div>Area: {room.area} m²</div>
                  <div>Cap: {room.capacity} seats</div>
                </div>
                <div className="text-[9px] text-slate-500 mt-0.5 italic">
                  Dims: {room.dims} (ESTIMATED DEMO GEOMETRY)
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* QUICK ACTIONS */}
        <div className="grid grid-cols-2 gap-2 pt-2 border-t border-slate-800 text-xs">
          <button
            onClick={() => { setActiveMode('measure'); setMeasureActive(true); }}
            className="p-2 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-200 flex items-center justify-center space-x-1.5"
          >
            <Ruler className="w-3.5 h-3.5 text-pink-400" />
            <span>Measure Dims</span>
          </button>

          <button
            onClick={() => triggerEmergency('fire', selectedTarget?.semanticName || 'Selected Campus Location')}
            className="p-2 rounded-lg bg-red-950/80 hover:bg-red-900 border border-red-500/40 text-red-300 flex items-center justify-center space-x-1.5 font-bold"
          >
            <Flame className="w-3.5 h-3.5 text-red-400" />
            <span>Simulate Fire</span>
          </button>
        </div>
      </div>
    </div>
  );
};
