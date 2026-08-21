import React, { useState } from 'react';
import { useCampus } from '../../context/CampusContext';
import { BUILDINGS_DATA } from '../../data/nsutCampusData';
import { ShieldAlert, Flame, Droplets, Users, Zap, Biohazard, StopCircle, AlertTriangle, GitBranch, CheckCircle2, MapPin, Play, ArrowRight, ShieldCheck, Activity } from 'lucide-react';

export const EmergencyPanel = () => {
  const { 
    incident, triggerEmergency, stopEmergency, 
    blockPlanARoute, blockPlanBRoute, 
    floodLevel, setFloodLevel,
    fireConfig, setFireConfig,
    selectedTarget, setSelectedTarget,
    floodConfig, setFloodConfig,
    routesState, activeSelectedRoute, setActiveSelectedRoute, routeValidity,
    corridorBState, staircaseCState,
    setSelectedBuilding, selectRoom, setCameraTarget
  } = useCampus();

  const [selectedType, setSelectedType] = useState('fire');
  const [locationMode, setLocationMode] = useState('dropdown'); // 'dropdown' | '3d_click'
  const [locationError, setLocationError] = useState('');

  const emergencyTypes = [
    { id: 'fire', label: 'FIRE', icon: Flame, color: 'text-red-400 border-red-500 bg-red-950/80' },
    { id: 'flood', label: 'FLOOD', icon: Droplets, color: 'text-cyan-400 border-cyan-500 bg-cyan-950/80' },
    { id: 'crowd', label: 'CROWD', icon: Users, color: 'text-purple-400 border-purple-500 bg-purple-950/80' },
    { id: 'power', label: 'POWER FAILURE', icon: Zap, color: 'text-amber-400 border-amber-500 bg-amber-950/80' },
    { id: 'structural', label: 'STRUCTURAL', icon: Biohazard, color: 'text-orange-400 border-orange-500 bg-orange-950/80' },
  ];

  const selectedBuildingData = BUILDINGS_DATA.find(b => b.id === fireConfig.buildingId) || BUILDINGS_DATA[0];
  const selectedRoomData = selectedBuildingData.rooms.find(r => r.id === fireConfig.roomId) || selectedBuildingData.rooms[0];

  // Build a canonical selectedTarget from the dropdown configuration.
  // This keeps the dropdown a valid selection source while NEVER overriding a 3D selection.
  const syncTargetFromConfig = () => {
    const b = BUILDINGS_DATA.find(x => x.id === fireConfig.buildingId) || BUILDINGS_DATA[0];
    const r = b.rooms.find(x => x.id === fireConfig.roomId) || b.rooms[0];
    const pos = r?.pos || b.position;
    setSelectedTarget({
      entityId: r?.id || b.id,
      entityType: r ? 'room' : 'building',
      buildingId: b.id,
      buildingName: b.name,
      floorId: fireConfig.floor,
      roomId: r?.id || null,
      semanticName: `${r?.name || b.name}${r ? ` (${b.name}, Floor ${fireConfig.floor})` : ` (${b.name})`}`,
      worldPosition: pos,
      source: 'dropdown'
    });
  };

  const handleStartSimulation = () => {
    setLocationError('');

    // Canonical source of truth = the actual user selection (3D click or synced dropdown).
    if (!selectedTarget || !selectedTarget.buildingId || !selectedTarget.worldPosition) {
      setLocationError('Select a valid campus location before starting the incident.');
      return;
    }

    // fireConfig provides only simulation parameters (severity / spread / people).
    // It MUST NOT override the selected building, floor, room, or world position.
    const targetBuilding = BUILDINGS_DATA.find(b => b.id === selectedTarget.buildingId) || null;
    setSelectedBuilding(targetBuilding);
    if (selectedTarget.roomId) {
      const r = targetBuilding?.rooms.find(x => x.id === selectedTarget.roomId);
      if (targetBuilding && r) selectRoom(r, targetBuilding);
    }

    const locName = selectedTarget.semanticName;
    const worldPosition = selectedTarget.worldPosition;

if (selectedType === 'fire') {
        triggerEmergency('fire', locName, { worldPosition: selectedTarget.worldPosition });
      } else if (selectedType === 'flood') {
        setFloodLevel(floodConfig.riseRate * 100);
        triggerEmergency('flood', floodConfig.locationName, { worldPosition: selectedTarget.worldPosition });
      } else {
        triggerEmergency(selectedType, locName, { worldPosition: selectedTarget.worldPosition });
      }
  };

  const handleSelect3DDirect = () => {
    setLocationMode('3d_click');
    alert("3D Spatial Picker Active: Click any building/room directly in the 3D canvas to target incident location!");
  };

  return (
    <div className="absolute top-20 right-4 z-20 w-96 font-mono select-none">
      <div className="p-4 rounded-2xl glass-panel border border-red-500/40 shadow-hud-red space-y-4 bg-[#0c0f17]/95 max-h-[85vh] overflow-y-auto pr-1">
        
        {/* HEADER */}
        <div className="flex items-center justify-between pb-3 border-b border-red-900/40">
          <div className="flex items-center space-x-2 text-red-400">
            <ShieldAlert className="w-5 h-5 animate-pulse" />
            <span className="font-bold text-white text-sm">SPATIAL INCIDENT ENGINE</span>
          </div>
          <span className={`px-2 py-0.5 rounded text-[9px] font-bold ${
            incident.active ? 'bg-red-600 text-white animate-bounce shadow-hud-red' : 'bg-slate-900 text-slate-400'
          }`}>
            {incident.active ? 'SIMULATION RUNNING' : 'USER CONFIGURATION'}
          </span>
        </div>

        {!incident.active ? (
          /* 100% USER-CONTROLLED SCENARIO CONFIGURATOR (Requirements 3, 4, 6, 7!) */
          <div className="space-y-3 text-xs">
            
            {/* STEP 1: SELECT EMERGENCY TYPE */}
            <div className="space-y-1.5">
              <div className="text-[10px] text-slate-400 uppercase font-bold tracking-wider">
                01. SELECT EMERGENCY TYPE
              </div>
              <div className="grid grid-cols-3 gap-1.5">
                {emergencyTypes.map((typeItem) => {
                  const IconComp = typeItem.icon;
                  const isSel = selectedType === typeItem.id;
                  return (
                    <button
                      key={typeItem.id}
                      onClick={() => setSelectedType(typeItem.id)}
                      className={`p-2 rounded-xl border text-left flex items-center space-x-1.5 transition-all ${
                        isSel ? `${typeItem.color} font-bold shadow-md` : 'bg-slate-900/80 text-slate-400 border-slate-800'
                      }`}
                    >
                      <IconComp className="w-3.5 h-3.5 shrink-0" />
                      <span className="text-[9.5px] truncate">{typeItem.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* STEP 2: USER LOCATION SELECTION */}
            <div className="p-3 rounded-xl bg-slate-900/90 border border-slate-800 space-y-2.5">
              <div className="flex items-center justify-between text-[10px] text-cyan-400 font-bold uppercase">
                <span className="flex items-center space-x-1">
                  <MapPin className="w-3.5 h-3.5 text-cyan-400" />
                  <span>02. INCIDENT LOCATION</span>
                </span>
                <button
                  onClick={handleSelect3DDirect}
                  className="px-2 py-0.5 rounded bg-cyan-950 hover:bg-cyan-900 border border-cyan-500/40 text-cyan-300 text-[9px]"
                >
                  3D Canvas Picker
                </button>
              </div>

              {/* Building Dropdown */}
              <div className="space-y-1">
                <label className="text-[9px] text-slate-400">Target Building:</label>
                <select
                  value={fireConfig.buildingId}
                  onChange={(e) => {
                    const bId = e.target.value;
                    const bData = BUILDINGS_DATA.find(b => b.id === bId);
                    setFireConfig(prev => ({
                      ...prev,
                      buildingId: bId,
                      locationName: `${bData?.name || 'Building'}, Floor ${prev.floor}`
                    }));
                    syncTargetFromConfig();
                  }}
                  className="w-full px-2.5 py-1.5 rounded-lg bg-slate-950 border border-slate-800 text-xs text-white focus:border-red-500 outline-none"
                >
                  {BUILDINGS_DATA.map(b => (
                    <option key={b.id} value={b.id}>{b.name} ({b.code})</option>
                  ))}
                </select>
              </div>

              {/* Floor & Room Selection */}
              <div className="grid grid-cols-2 gap-2">
                <div className="space-y-1">
                  <label className="text-[9px] text-slate-400">Floor Level:</label>
                  <select
                    value={fireConfig.floor}
                    onChange={(e) => { setFireConfig(prev => ({ ...prev, floor: Number(e.target.value) })); syncTargetFromConfig(); }}
                    className="w-full px-2.5 py-1.5 rounded-lg bg-slate-950 border border-slate-800 text-xs text-white focus:border-red-500 outline-none"
                  >
                    {[1, 2, 3, 4, 5].map(f => (
                      <option key={f} value={f}>Floor {f}</option>
                    ))}
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="text-[9px] text-slate-400">Room / Area:</label>
                  <select
                    value={fireConfig.roomId}
                    onChange={(e) => {
                      const rId = e.target.value;
                      const rData = selectedBuildingData.rooms.find(r => r.id === rId);
                      setFireConfig(prev => ({
                        ...prev,
                        roomId: rId,
                        locationName: `${rData?.name || 'Room'} (${selectedBuildingData.name})`
                      }));
                      syncTargetFromConfig();
                    }}
                    className="w-full px-2.5 py-1.5 rounded-lg bg-slate-950 border border-slate-800 text-xs text-white focus:border-red-500 outline-none"
                  >
                    {selectedBuildingData.rooms.map(r => (
                      <option key={r.id} value={r.id}>{r.name}</option>
                    ))}
                  </select>
                </div>
              </div>
            </div>

            {/* STEP 3: FIRE CONFIGURATION (Requirement 4 & 6!) */}
            {selectedType === 'fire' && (
              <div className="p-3 rounded-xl bg-slate-900/90 border border-slate-800 space-y-2.5">
                <div className="text-[10px] text-red-400 uppercase font-bold tracking-wider">
                  03. FIRE PARAMETERS
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <div className="space-y-1">
                    <label className="text-[9px] text-slate-400">Fire Intensity:</label>
                    <select
                      value={fireConfig.intensity}
                      onChange={(e) => setFireConfig(prev => ({ ...prev, intensity: e.target.value }))}
                      className="w-full px-2.5 py-1 bg-slate-950 border border-slate-800 text-xs text-white rounded outline-none"
                    >
                      {['LOW', 'MEDIUM', 'HIGH', 'CRITICAL'].map(i => (
                        <option key={i} value={i}>{i}</option>
                      ))}
                    </select>
                  </div>

                  <div className="space-y-1">
                    <label className="text-[9px] text-slate-400">Spread Rate:</label>
                    <select
                      value={fireConfig.spreadRate}
                      onChange={(e) => setFireConfig(prev => ({ ...prev, spreadRate: e.target.value }))}
                      className="w-full px-2.5 py-1 bg-slate-950 border border-slate-800 text-xs text-white rounded outline-none"
                    >
                      {['SLOW', 'NORMAL', 'FAST'].map(s => (
                        <option key={s} value={s}>{s}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <div className="space-y-1">
                    <label className="text-[9px] text-slate-400">People in Room:</label>
                    <input
                      type="number"
                      value={fireConfig.peopleInRoom}
                      onChange={(e) => setFireConfig(prev => ({ ...prev, peopleInRoom: Number(e.target.value) }))}
                      className="w-full px-2.5 py-1 bg-slate-950 border border-slate-800 text-xs text-white rounded outline-none"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-[9px] text-slate-400">People on Floor:</label>
                    <input
                      type="number"
                      value={fireConfig.peopleOnFloor}
                      onChange={(e) => setFireConfig(prev => ({ ...prev, peopleOnFloor: Number(e.target.value) }))}
                      className="w-full px-2.5 py-1 bg-slate-950 border border-slate-800 text-xs text-white rounded outline-none"
                    />
                  </div>
                </div>
              </div>
            )}

            {/* STEP 3: FLOOD CONFIGURATION (Requirement 7!) */}
            {selectedType === 'flood' && (
              <div className="p-3 rounded-xl bg-slate-900/90 border border-slate-800 space-y-2.5">
                <div className="text-[10px] text-cyan-400 uppercase font-bold tracking-wider">
                  03. FLOOD PARAMETERS
                </div>

                <div className="space-y-1">
                  <label className="text-[9px] text-slate-400">Water Rise Rate:</label>
                  <div className="grid grid-cols-3 gap-1 text-[9px] font-bold text-center">
                    {[0.1, 0.3, 0.5].map(rate => (
                      <button
                        key={rate}
                        onClick={() => setFloodConfig(prev => ({ ...prev, riseRate: rate }))}
                        className={`py-1 rounded border transition-all ${
                          floodConfig.riseRate === rate
                            ? 'bg-cyan-600 text-white border-cyan-400 shadow-hud-cyan'
                            : 'bg-slate-950 text-slate-400 border-slate-800'
                        }`}
                      >
                        {rate} m/min
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* STEP 4: START SIMULATION BUTTON */}
            <button
              onClick={handleStartSimulation}
              className="w-full py-3 rounded-xl bg-red-600 hover:bg-red-500 text-white font-bold flex items-center justify-center space-x-2 shadow-hud-red transition-all text-xs"
            >
              <Play className="w-4 h-4 fill-white" />
              <span>START {selectedType.toUpperCase()} SIMULATION</span>
            </button>

            {locationError && (
              <div className="p-2.5 rounded-lg bg-amber-950/60 border border-amber-500/60 text-[10px] text-amber-200 font-bold text-center">
                ⚠ {locationError}
              </div>
            )}
          </div>
        ) : (
          /* ACTIVE INCIDENT HUD, ANALYTICS & SAFEST ROUTES (Requirements 15, 16, 17, 18, 23!) */
          <div className="space-y-3.5">
            
            {/* INCIDENT BANNER */}
            <div className="p-3 rounded-xl bg-red-950/80 border border-red-500/60 space-y-1">
              <div className="flex items-center justify-between text-xs font-bold text-red-300">
                <span className="uppercase">ACTIVE: {incident.type.toUpperCase()}</span>
                <span className="text-[9px] bg-red-600 text-white px-2 py-0.5 rounded font-bold animate-pulse">LIVE HAZARD</span>
              </div>
              <div className="text-xs text-white font-mono">{incident.locationName}</div>
            </div>

            {/* SAFEST ROUTE A / FASTEST B / LOWEST CONGESTION C (Requirement 15 & 16!) */}
            <div className="p-3 rounded-xl bg-slate-900 border border-slate-800 space-y-2">
              <div className="text-[10px] text-cyan-400 uppercase font-bold tracking-wider flex items-center justify-between">
                <span>SAFEST EVACUATION ROUTES</span>
                <span className="text-slate-400">3 OPTIONS</span>
              </div>

              <div className="space-y-1.5">
                {Object.values(routesState).map((route) => {
                  const isSel = activeSelectedRoute === route.id;
                  const valid = routeValidity[route.id];
                  return (
                    <div
                      key={route.id}
                      onClick={() => valid && setActiveSelectedRoute(route.id)}
                      className={`p-2.5 rounded-xl border text-xs transition-all ${
                        !valid
                          ? 'bg-slate-900/60 text-slate-600 border-slate-800 cursor-not-allowed'
                          : isSel
                            ? 'bg-cyan-950/90 text-cyan-200 border-cyan-500 shadow-hud-cyan cursor-pointer'
                            : 'bg-slate-950/80 text-slate-400 border-slate-800 hover:text-white cursor-pointer'
                      }`}
                    >
                      {!valid && (
                        <span className="float-right px-1.5 py-0.5 rounded text-[8px] font-bold bg-red-950 text-red-300 border border-red-500/50">
                          CLOSED / UNAVAILABLE
                        </span>
                      )}
                      <div className="flex items-center justify-between font-bold">
                        <span>{route.name}</span>
                        <span className="text-white font-mono">{route.time}</span>
                      </div>
                      <div className="text-[9.5px] text-slate-300 pt-1 leading-tight">{route.description}</div>
                      <div className="flex items-center justify-between text-[9px] pt-1 text-slate-400">
                        <span>Distance: {route.dist}</span>
                        <span>Capacity: {route.capacity}</span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* CORRIDOR & STAIRCASE ANALYTICS (Requirement 17 & 18!) */}
            <div className="p-3 rounded-xl bg-slate-900 border border-slate-800 space-y-2 text-xs">
              <div className="text-[10px] text-slate-400 uppercase font-bold tracking-wider">
                INFRASTRUCTURE BOTTLENECK INSPECTOR
              </div>

              {/* Corridor Density */}
              <div className="p-2 rounded-lg bg-slate-950 border border-slate-800 flex items-center justify-between">
                <div>
                  <div className="font-bold text-white text-[11px]">CORRIDOR B (Floor 3)</div>
                  <div className="text-[9px] text-slate-400">Density: {corridorBState.density}% ({corridorBState.current}/{corridorBState.capacity})</div>
                </div>
                <span className="px-2 py-0.5 rounded text-[9px] font-bold bg-amber-950 text-amber-300 border border-amber-500/40">
                  {corridorBState.status}
                </span>
              </div>

              {/* Staircase Safety */}
              <div className="p-2 rounded-lg bg-slate-950 border border-slate-800 flex items-center justify-between">
                <div>
                  <div className="font-bold text-white text-[11px]">STAIRCASE C (West Wing)</div>
                  <div className="text-[9px] text-slate-400">Flow: {staircaseCState.current}/min</div>
                </div>
                <span className="px-2 py-0.5 rounded text-[9px] font-bold bg-emerald-950 text-emerald-300 border border-emerald-500/40">
                  {staircaseCState.status}
                </span>
              </div>
            </div>

            {/* ROUTE FAILURE CONTINGENCY ENGINE (Requirement 23!) */}
            <div className="p-3 rounded-xl bg-slate-900 border border-slate-800 space-y-2">
              <div className="text-[10px] text-red-400 uppercase font-bold tracking-wider flex items-center space-x-1">
                <AlertTriangle className="w-3.5 h-3.5 text-red-400" />
                <span>FAILURE CONTINGENCY TRIGGERS</span>
              </div>

              <div className="space-y-1.5">
                <button
                  onClick={blockPlanARoute}
                  className="w-full py-2 rounded-lg bg-amber-950/80 hover:bg-amber-900 border border-amber-500/50 text-amber-300 text-xs font-bold flex items-center justify-center space-x-1.5 shadow-hud-amber"
                >
                  <AlertTriangle className="w-3.5 h-3.5" />
                  <span>BLOCK GATE 2 (TRIGGER PLAN B)</span>
                </button>

                <button
                  onClick={blockPlanBRoute}
                  className="w-full py-2 rounded-lg bg-pink-950/80 hover:bg-pink-900 border border-pink-500/50 text-pink-300 text-xs font-bold flex items-center justify-center space-x-1.5"
                >
                  <AlertTriangle className="w-3.5 h-3.5" />
                  <span>BLOCK STAIRCASE B (TRIGGER PLAN C)</span>
                </button>
              </div>
            </div>

            <button
              onClick={stopEmergency}
              className="w-full py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-300 text-xs font-bold flex items-center justify-center space-x-2"
            >
              <StopCircle className="w-4 h-4 text-red-400" />
              <span>TERMINATE SIMULATION</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
