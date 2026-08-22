import React, { useState } from 'react';
import { useCampus } from '../../context/CampusContext';
import { BUILDINGS_DATA } from '../../data/nsutCampusData';
import { ShieldAlert, Flame, Droplets, Users, Zap, Biohazard, StopCircle, AlertTriangle, Mountain, Play } from 'lucide-react';

// Global / campus-wide hazards default to ALL affected area.
const GLOBAL_HAZARDS = new Set(['earthquake']);

// Localized hazards can affect one or many selected locations.
const HAZARD_TYPES = [
  { id: 'fire', label: 'FIRE', icon: Flame, color: 'text-red-400 border-red-500 bg-red-950/80' },
  { id: 'flood', label: 'FLOOD', icon: Droplets, color: 'text-cyan-400 border-cyan-500 bg-cyan-950/80' },
  { id: 'earthquake', label: 'EARTHQUAKE', icon: Mountain, color: 'text-amber-400 border-amber-500 bg-amber-950/80' },
  { id: 'structural', label: 'STRUCTURAL', icon: Biohazard, color: 'text-orange-400 border-orange-500 bg-orange-950/80' },
  { id: 'crowd', label: 'CROWD', icon: Users, color: 'text-purple-400 border-purple-500 bg-purple-950/80' },
  { id: 'power', label: 'POWER FAILURE', icon: Zap, color: 'text-yellow-400 border-yellow-500 bg-yellow-950/80' },
];

export const EmergencyPanel = () => {
  const {
    incident, incidents, triggerEmergency, stopEmergency, stopIncident,
    blockPlanARoute, blockPlanBRoute,
    floodLevel, setFloodLevel,
    fireConfig, setFireConfig,
    floodConfig, setFloodConfig,
    routesState, activeSelectedRoute, setActiveSelectedRoute, routeValidity,
    corridorBState, staircaseCState,
    selectedTarget, setSelectedTarget
  } = useCampus();

  const [selectedType, setSelectedType] = useState('fire');
  const [pendingBuildingId, setPendingBuildingId] = useState(BUILDINGS_DATA[0].id);
  const [pendingFloorId, setPendingFloorId] = useState(1);
  const [pendingRoomId, setPendingRoomId] = useState(null);
  // Multiple independent affected locations for a single hazard simulation.
  const [selectedTargets, setSelectedTargets] = useState([]); // [{ buildingId, buildingName, worldPosition, floorId, roomId, locationName }]
  const [earthquakeScope, setEarthquakeScope] = useState('all');
  const [locationError, setLocationError] = useState('');

  const isGlobal = GLOBAL_HAZARDS.has(selectedType);
  const pendingBuilding = BUILDINGS_DATA.find(x => x.id === pendingBuildingId);
  const pendingRooms = (pendingBuilding?.rooms || []).filter(r => r.floor === Number(pendingFloorId));

  const addTarget = () => {
    const b = pendingBuilding;
    if (!b) return;
    if (selectedTargets.some(t => t.buildingId === b.id)) return; // dedupe
    const room = pendingRooms[0];
    const locationName = room ? room.name : b.name;
    setSelectedTargets(prev => [...prev, {
      buildingId: b.id,
      buildingName: b.name,
      worldPosition: b.position,
      floorId: Number(pendingFloorId),
      roomId: room ? room.id : null,
      locationName
    }]);
    setPendingRoomId(room ? room.id : null);
  };

  const removeTarget = (id) => {
    setSelectedTargets(prev => prev.filter(t => t.buildingId !== id));
  };

  const handleStartSimulation = () => {
    setLocationError('');

    // Global / campus-wide hazard: Earthquake defaults to ALL.
    if (selectedType === 'earthquake') {
      triggerEmergency('earthquake', 'Campus-Wide Earthquake (ALL)', {
        scope: 'all',
        buildingId: 'all',
        worldPosition: [0, 0, 0]
      });
      return;
    }

    // Localized hazards require at least one affected location.
    if (!selectedTargets.length) {
      setLocationError('Add at least one affected location before starting the incident.');
      return;
    }

    // Create one independent incident per selected location.
    selectedTargets.forEach(t => {
      if (selectedType === 'flood') setFloodLevel(floodConfig.riseRate * 100);
      triggerEmergency(selectedType, t.locationName, {
        worldPosition: t.worldPosition,
        buildingId: t.buildingId,
        floorId: t.floorId,
        roomId: t.roomId,
        locationName: t.locationName
      });
    });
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

            {/* STEP 1: SELECT HAZARD TYPE */}
            <div className="space-y-1.5">
              <div className="text-[10px] text-slate-400 uppercase font-bold tracking-wider">
                01. SELECT HAZARD TYPE
              </div>
              <div className="grid grid-cols-3 gap-1.5">
                {HAZARD_TYPES.map((typeItem) => {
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

            {/* STEP 2: AFFECTED LOCATIONS / SCOPE */}
            {isGlobal ? (
              <div className="p-3 rounded-xl bg-slate-900/90 border border-slate-800 space-y-2">
                <div className="text-[10px] text-amber-400 uppercase font-bold tracking-wider">
                  02. AFFECTED AREA
                </div>
                <div className="flex items-center space-x-2">
                  <span className="px-3 py-1 rounded-lg bg-amber-600 text-white font-bold text-[10px] border border-amber-400 shadow-hud-amber">
                    ALL (CAMPUS-WIDE)
                  </span>
                </div>
                <div className="text-[9px] text-slate-400">
                  {selectedType === 'earthquake'
                    ? 'Earthquake is campus-wide by default. Localized simulation can be added later.'
                    : 'This hazard affects the entire campus.'}
                </div>
              </div>
            ) : (
              <div className="p-3 rounded-xl bg-slate-900/90 border border-slate-800 space-y-2.5">
                <div className="flex items-center justify-between text-[10px] text-cyan-400 font-bold uppercase">
                  <span className="flex items-center space-x-1">
                    <span>02. AFFECTED LOCATIONS</span>
                  </span>
                </div>

                <div className="space-y-1.5">
                  <label className="text-[9px] text-slate-400">Add Building:</label>
                  <select
                    value={pendingBuildingId}
                    onChange={(e) => { setPendingBuildingId(e.target.value); setPendingFloorId(1); setPendingRoomId(null); }}
                    className="w-full px-2.5 py-1.5 rounded-lg bg-slate-950 border border-slate-800 text-xs text-white focus:border-red-500 outline-none"
                  >
                    {BUILDINGS_DATA.map(b => (
                      <option key={b.id} value={b.id}>{b.name}</option>
                    ))}
                  </select>

                  <div className="grid grid-cols-2 gap-1.5">
                    <select
                      value={pendingFloorId}
                      onChange={(e) => { setPendingFloorId(Number(e.target.value)); setPendingRoomId(null); }}
                      className="px-2 py-1.5 rounded-lg bg-slate-950 border border-slate-800 text-xs text-white outline-none"
                    >
                      <option value={1}>Floor 1</option>
                      <option value={2}>Floor 2</option>
                      <option value={3}>Floor 3</option>
                      <option value={4}>Floor 4</option>
                      <option value={5}>Floor 5</option>
                    </select>
                    <select
                      value={pendingRoomId || ''}
                      onChange={(e) => setPendingRoomId(e.target.value || null)}
                      className="px-2 py-1.5 rounded-lg bg-slate-950 border border-slate-800 text-xs text-white outline-none"
                    >
                      <option value="">Room (any)</option>
                      {pendingRooms.map(r => (
                        <option key={r.id} value={r.id}>{r.name}</option>
                      ))}
                    </select>
                  </div>

                  <button
                    onClick={addTarget}
                    className="w-full px-2.5 py-1.5 rounded-lg bg-cyan-600 hover:bg-cyan-500 text-white text-[10px] font-bold border border-cyan-400"
                  >
                    + ADD TARGET
                  </button>
                </div>

                <div className="space-y-1">
                  <div className="text-[9px] text-slate-400">
                    Selected ({selectedTargets.length}):
                  </div>
                  {selectedTargets.length === 0 ? (
                    <div className="text-[9px] text-slate-600 italic">None — add at least one location.</div>
                  ) : (
                    <div className="space-y-1">
                      {selectedTargets.map(t => {
                        const building = BUILDINGS_DATA.find(b => b.id === t.buildingId);
                        const roomsOnFloor = (building?.rooms || []).filter(r => r.floor === (t.floorId || 1));
                        return (
                          <div
                            key={t.buildingId}
                            className="space-y-1 p-2 rounded-lg bg-slate-950 border border-slate-800 text-[10px] text-white"
                          >
                            <div className="flex items-center justify-between">
                              <span className="font-bold truncate">{t.buildingName}</span>
                              <button
                                onClick={() => removeTarget(t.buildingId)}
                                className="ml-2 px-1.5 rounded bg-red-950 text-red-300 border border-red-500/50 hover:bg-red-900 font-bold"
                                title="Remove location"
                              >
                                ✕
                              </button>
                            </div>
                            <div className="grid grid-cols-2 gap-1">
                              <select
                                value={t.floorId || 1}
                                onChange={(e) => setSelectedTargets(prev => prev.map(x => x.buildingId === t.buildingId ? { ...x, floorId: Number(e.target.value), roomId: null, locationName: x.buildingName } : x))}
                                className="px-2 py-1 rounded bg-slate-900 border border-slate-700 text-white outline-none"
                              >
                                <option value={1}>F1</option>
                                <option value={2}>F2</option>
                                <option value={3}>F3</option>
                                <option value={4}>F4</option>
                                <option value={5}>F5</option>
                              </select>
                              <select
                                value={t.roomId || ''}
                                onChange={(e) => setSelectedTargets(prev => prev.map(x => {
                                  if (x.buildingId !== t.buildingId) return x;
                                  const selectedRoom = (building?.rooms || []).find(r => r.id === e.target.value);
                                  return { ...x, roomId: e.target.value || null, locationName: selectedRoom ? selectedRoom.name : x.buildingName };
                                }))}
                                className="px-2 py-1 rounded bg-slate-900 border border-slate-700 text-white outline-none"
                              >
                                <option value="">Room (any)</option>
                                {roomsOnFloor.map(r => (
                                  <option key={r.id} value={r.id}>{r.name}</option>
                                ))}
                              </select>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* STEP 3: FIRE PARAMETERS (Requirement 4 & 6!) */}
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

            {/* STEP 3: FLOOD PARAMETERS (Requirement 7!) */}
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
                <span className="uppercase">ACTIVE: {incident.type.toUpperCase()}{incident.scope === 'all' ? ' (ALL)' : ''}</span>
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

            {/* ACTIVE INCIDENTS — individual stop (does NOT stop the others) */}
            <div className="p-3 rounded-xl bg-slate-900 border border-slate-800 space-y-1.5">
              <div className="text-[10px] text-slate-400 uppercase font-bold tracking-wider">ACTIVE INCIDENTS ({incidents.filter(i => i.active).length})</div>
              {incidents.filter(i => i.active).map((inc) => (
                <div key={inc.incidentId} className="flex items-center justify-between px-2 py-1.5 rounded-lg bg-slate-950 border border-slate-800">
                  <div className="text-[10px] text-white truncate max-w-[160px]">
                    <span className="font-bold uppercase text-red-300">{inc.type}</span>
                    <span className="text-slate-400 ml-1">{inc.locationName}</span>
                  </div>
                  <button
                    onClick={() => stopIncident(inc.incidentId)}
                    className="px-2 py-0.5 rounded bg-red-950 text-red-300 border border-red-500/50 hover:bg-red-900 text-[9px] font-bold"
                  >STOP</button>
                </div>
              ))}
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
