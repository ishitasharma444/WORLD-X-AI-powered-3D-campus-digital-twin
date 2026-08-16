import React, { useState } from 'react';
import { useCampus } from '../../context/CampusContext';
import { BUILDINGS_DATA } from '../../data/nsutCampusData';
import { ShieldAlert, Flame, Droplets, Users, AlertTriangle, Play, ChevronRight, ArrowRight, ShieldCheck, MapPin } from 'lucide-react';

export const RightAIPanel = () => {
  const { 
    incident, triggerEmergency, stopEmergency,
    setCameraTarget, setSelectedBuilding, selectRoom,
    setTimeline
  } = useCampus();

  const [selectedType, setSelectedType] = useState('fire');
  const [selectedBuildingId, setSelectedBuildingId] = useState('main_academic');
  const [selectedFloorNum, setSelectedFloorNum] = useState(3);
  const [selectedRoomId, setSelectedRoomId] = useState('room_304');
  const [selectedSeverity, setSelectedSeverity] = useState('Critical');

  const selectedBuildingData = BUILDINGS_DATA.find(b => b.id === selectedBuildingId) || BUILDINGS_DATA[0];
  const selectedRoomData = selectedBuildingData.rooms.find(r => r.id === selectedRoomId) || selectedBuildingData.rooms[0];

  const handleStartSimulation = () => {
    setSelectedBuilding(selectedBuildingData);
    if (selectedRoomData) {
      selectRoom(selectedRoomData, selectedBuildingData);
    }
    const locName = `${selectedRoomData?.name || 'Selected Room'} (${selectedBuildingData.name}, Floor ${selectedFloorNum})`;
    triggerEmergency(selectedType, locName);
  };

  return (
    <aside className="absolute top-20 right-4 bottom-4 z-20 w-80 font-mono select-none flex flex-col space-y-3 overflow-y-auto pr-1">
      <div className="p-3.5 rounded-2xl glass-panel border border-slate-800 shadow-2xl bg-[#0c0f17]/95 space-y-3.5 text-xs">
        
        {/* 1. EMERGENCY CONTROL SECTION (Exact Reference Image 1!) */}
        <div className="space-y-2">
          <div className="text-[10px] text-slate-400 uppercase font-bold tracking-wider">EMERGENCY CONTROL</div>
          <div className="grid grid-cols-4 gap-2">
            <button
              onClick={() => setSelectedType('fire')}
              className={`p-2.5 rounded-xl border flex flex-col items-center justify-center space-y-1 transition-all ${
                selectedType === 'fire'
                  ? 'bg-red-950 text-white border-red-500 shadow-hud-red font-bold'
                  : 'bg-slate-900/80 text-slate-400 border-slate-800 hover:text-white'
              }`}
            >
              <Flame className="w-5 h-5 text-red-400" />
              <span className="text-[9.5px]">Fire</span>
            </button>

            <button
              onClick={() => setSelectedType('flood')}
              className={`p-2.5 rounded-xl border flex flex-col items-center justify-center space-y-1 transition-all ${
                selectedType === 'flood'
                  ? 'bg-cyan-950 text-white border-cyan-500 shadow-hud-cyan font-bold'
                  : 'bg-slate-900/80 text-slate-400 border-slate-800 hover:text-white'
              }`}
            >
              <Droplets className="w-5 h-5 text-cyan-400" />
              <span className="text-[9.5px]">Flood</span>
            </button>

            <button
              onClick={() => setSelectedType('crowd')}
              className={`p-2.5 rounded-xl border flex flex-col items-center justify-center space-y-1 transition-all ${
                selectedType === 'crowd'
                  ? 'bg-purple-950 text-white border-purple-500 shadow-lg font-bold'
                  : 'bg-slate-900/80 text-slate-400 border-slate-800 hover:text-white'
              }`}
            >
              <Users className="w-5 h-5 text-purple-400" />
              <span className="text-[9.5px]">Crowd</span>
            </button>

            <button
              onClick={() => setSelectedType('hazard')}
              className={`p-2.5 rounded-xl border flex flex-col items-center justify-center space-y-1 transition-all ${
                selectedType === 'hazard'
                  ? 'bg-amber-950 text-white border-amber-500 shadow-hud-amber font-bold'
                  : 'bg-slate-900/80 text-slate-400 border-slate-800 hover:text-white'
              }`}
            >
              <AlertTriangle className="w-5 h-5 text-amber-400" />
              <span className="text-[9.5px]">Hazard</span>
            </button>
          </div>
        </div>

        {/* 2. SELECT LOCATION SECTION (Reference Image Dropdowns!) */}
        <div className="space-y-2 pt-1 border-t border-slate-800">
          <div className="text-[10px] text-slate-400 uppercase font-bold tracking-wider">SELECT LOCATION</div>
          
          <div className="space-y-2">
            <div className="space-y-1">
              <label className="text-[9px] text-slate-400">Building</label>
              <select
                value={selectedBuildingId}
                onChange={(e) => setSelectedBuildingId(e.target.value)}
                className="w-full px-2.5 py-1.5 rounded-xl bg-slate-900 border border-slate-800 text-xs text-white focus:border-red-500 outline-none"
              >
                {BUILDINGS_DATA.map(b => (
                  <option key={b.id} value={b.id}>{b.name}</option>
                ))}
              </select>
            </div>

            <div className="space-y-1">
              <label className="text-[9px] text-slate-400">Floor</label>
              <select
                value={selectedFloorNum}
                onChange={(e) => setSelectedFloorNum(Number(e.target.value))}
                className="w-full px-2.5 py-1.5 rounded-xl bg-slate-900 border border-slate-800 text-xs text-white focus:border-red-500 outline-none"
              >
                {[1, 2, 3, 4, 5].map(f => (
                  <option key={f} value={f}>{f === 1 ? 'Ground Floor' : `${f}rd Floor`}</option>
                ))}
              </select>
            </div>

            <div className="space-y-1">
              <label className="text-[9px] text-slate-400">Room / Area</label>
              <select
                value={selectedRoomId}
                onChange={(e) => setSelectedRoomId(e.target.value)}
                className="w-full px-2.5 py-1.5 rounded-xl bg-slate-900 border border-slate-800 text-xs text-white focus:border-red-500 outline-none"
              >
                {selectedBuildingData.rooms.map(r => (
                  <option key={r.id} value={r.id}>{r.name}</option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* 3. INCIDENT DETAILS & BIG RED BUTTON */}
        <div className="space-y-2 pt-1 border-t border-slate-800">
          <div className="text-[10px] text-slate-400 uppercase font-bold tracking-wider">INCIDENT DETAILS</div>
          
          <div className="space-y-1.5">
            <div className="text-[9px] text-slate-400">Severity</div>
            <div className="grid grid-cols-4 gap-1 text-[9.5px] font-bold text-center">
              {['Low', 'Medium', 'High', 'Critical'].map((sev) => (
                <button
                  key={sev}
                  onClick={() => setSelectedSeverity(sev)}
                  className={`py-1 rounded-lg border transition-all ${
                    selectedSeverity === sev
                      ? 'bg-red-600 text-white border-red-500 shadow-hud-red'
                      : 'bg-slate-900 text-slate-400 border-slate-800'
                  }`}
                >
                  {sev}
                </button>
              ))}
            </div>
          </div>

          <button
            onClick={handleStartSimulation}
            className="w-full py-2.5 mt-2 rounded-xl bg-red-600 hover:bg-red-500 text-white font-bold flex items-center justify-center space-x-2 shadow-hud-red transition-all text-xs"
          >
            <Play className="w-4 h-4 fill-white" />
            <span>Start Simulation</span>
          </button>
        </div>

        {/* 4. AI RESPONSE SUMMARY SECTION (Exact Reference Image 1!) */}
        <div className="p-3 rounded-xl bg-slate-900/90 border border-slate-800 space-y-2 pt-2 border-t border-slate-800">
          <div className="text-[10px] text-slate-400 uppercase font-bold tracking-wider">AI RESPONSE SUMMARY</div>
          
          <div className="grid grid-cols-2 gap-2 text-[10.5px]">
            <div>
              <div className="text-[9px] text-slate-400">Recommended Plan</div>
              <div className="font-bold text-emerald-400 flex items-center space-x-1">
                <span>PLAN A</span>
                <ArrowRight className="w-3 h-3 text-emerald-400" />
              </div>
            </div>

            <div>
              <div className="text-[9px] text-slate-400">Est. Evacuation Time</div>
              <div className="font-bold text-white">4 min 18 sec</div>
            </div>

            <div>
              <div className="text-[9px] text-slate-400">Risk Level</div>
              <div className="font-bold text-emerald-400">Low</div>
            </div>

            <div>
              <div className="text-[9px] text-slate-400">Confidence</div>
              <div className="font-bold text-white">87%</div>
            </div>
          </div>

          <button 
            onClick={() => alert("Viewing Response Judge candidate plan comparison matrix.")}
            className="w-full py-1.5 rounded-lg bg-slate-950 hover:bg-slate-800 border border-slate-800 text-slate-300 text-[10px] font-bold flex items-center justify-center space-x-1.5 transition-colors"
          >
            <span>View Full Plans</span>
          </button>
        </div>

        {/* 5. CAMPUS MAP (2D OVERVIEW) BOX WITH LEGEND (Exact Reference Image 1!) */}
        <div className="p-3 rounded-xl bg-slate-900/90 border border-slate-800 space-y-2">
          <div className="text-[10px] text-slate-400 uppercase font-bold tracking-wider">CAMPUS MAP (2D OVERVIEW)</div>
          
          {/* Mini 2D Schematic Preview Box */}
          <div className="w-full h-28 rounded-lg bg-slate-950 border border-slate-800 overflow-hidden relative">
            <svg viewBox="-100 -80 200 160" className="w-full h-full">
              <circle cx="0" cy="0" r="55" fill="none" stroke="#1e293b" strokeWidth="3" />
              <rect x="-20" y="-15" width="40" height="30" fill="#1e293b" stroke="#00f0ff" strokeWidth="1" />
              <circle cx="40" cy="-25" r="10" fill="#0f172a" stroke="#00e676" strokeWidth="1" />
              <rect x="35" y="10" width="30" height="25" fill="#1e293b" stroke="#ffb300" strokeWidth="1" />
              <circle cx="0" cy="70" r="4" fill="#ef4444" />
              <circle cx="70" cy="25" r="4" fill="#f59e0b" />
              {incident.active && <circle cx="0" cy="10" r="5" fill="#ef4444" className="animate-ping" />}
            </svg>
          </div>

          {/* Color Legend Bar */}
          <div className="flex justify-between items-center text-[9px] text-slate-400 pt-1">
            <span className="flex items-center space-x-1"><span className="w-2 h-2 rounded-full bg-emerald-500 inline-block" /><span>Safe</span></span>
            <span className="flex items-center space-x-1"><span className="w-2 h-2 rounded-full bg-amber-400 inline-block" /><span>Warning</span></span>
            <span className="flex items-center space-x-1"><span className="w-2 h-2 rounded-full bg-orange-500 inline-block" /><span>High Risk</span></span>
            <span className="flex items-center space-x-1"><span className="w-2 h-2 rounded-full bg-red-600 inline-block" /><span>Critical</span></span>
          </div>
        </div>

      </div>
    </aside>
  );
};
