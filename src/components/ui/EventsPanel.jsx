import React from 'react';
import { useCampus } from '../../context/CampusContext';
import { EVENT_SCENARIOS } from '../../data/nsutCampusData';
import { Calendar, Users, MapPin, AlertTriangle, ShieldCheck, Play, Car, ArrowRight } from 'lucide-react';

export const EventsPanel = () => {
  const { 
    eventConfig, setEventConfig,
    parkingConfig, setParkingConfig,
    triggerTechFestEvent, parkingState,
    selectedEvent, setSelectedEvent,
    EVENT_SCENARIOS
  } = useCampus();

  const parkingAOcc = parkingState?.[0]?.occupied || 72;

  const handleSelectScenario = (scenario) => {
    setSelectedEvent({ id: scenario.id, name: scenario.name, worldPosition: scenario.worldPosition, active: true });
    setEventConfig(prev => ({
      ...prev,
      name: scenario.name,
      totalAttendees: scenario.expectedAttendance
    }));
  };

  const handleStartEventSimulation = () => {
    triggerTechFestEvent();
  };

  return (
    <div className="absolute top-20 right-4 z-20 w-96 font-mono select-none">
      <div className="p-4 rounded-2xl glass-panel border border-amber-500/40 shadow-hud-amber space-y-4 bg-[#0c0f17]/95 max-h-[85vh] overflow-y-auto pr-1">
        
        {/* HEADER */}
        <div className="flex items-center justify-between pb-3 border-b border-amber-900/40">
          <div className="flex items-center space-x-2 text-amber-400">
            <Calendar className="w-5 h-5 animate-pulse" />
            <span className="font-bold text-white text-sm">EVENT & CROWD CONFIGURATOR</span>
          </div>
          <span className="px-2 py-0.5 rounded text-[9px] font-bold bg-amber-950 text-amber-300 border border-amber-500/40">
            CROWD ENGINE
          </span>
        </div>

        {/* 0. SELECT CAMPUS EVENT (selectable scenario -> drives 3D map marker) */}
        <div className="p-3 rounded-xl bg-slate-900/90 border border-slate-800 space-y-2">
          <div className="text-[10px] text-amber-400 uppercase font-bold tracking-wider">
            00. SELECT EVENT
          </div>
          <div className="space-y-1.5">
            {EVENT_SCENARIOS.map((scenario) => {
              const isSelected = selectedEvent?.id === scenario.id;
              return (
                <button
                  key={scenario.id}
                  onClick={() => handleSelectScenario(scenario)}
                  className={`w-full text-left px-2.5 py-2 rounded-lg border text-[10px] transition-all ${
                    isSelected
                      ? 'bg-amber-950 border-amber-500/70 text-amber-200 shadow-hud-amber'
                      : 'bg-slate-950 border-slate-800 text-slate-300 hover:bg-slate-800'
                  }`}
                >
                  <div className="font-bold text-white leading-tight">{scenario.name}</div>
                  <div className="text-[9px] text-slate-400 mt-0.5 flex items-center justify-between">
                    <span>{scenario.primaryVenue}</span>
                    <span className="text-cyan-400 font-bold">{scenario.expectedAttendance.toLocaleString()} pax</span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* 1. EVENT CONFIGURATION (Requirement 9 & 10!) */}
        <div className="space-y-3 text-xs">
          
          <div className="p-3 rounded-xl bg-slate-900/90 border border-slate-800 space-y-2.5">
            <div className="text-[10px] text-amber-400 uppercase font-bold tracking-wider">
              01. EVENT SPECIFICATIONS
            </div>

            <div className="space-y-1">
              <label className="text-[9px] text-slate-400">Event Title:</label>
              <input
                type="text"
                value={eventConfig.name}
                onChange={(e) => setEventConfig(prev => ({ ...prev, name: e.target.value }))}
                className="w-full px-2.5 py-1.5 rounded-lg bg-slate-950 border border-slate-800 text-xs text-white outline-none"
              />
            </div>

            <div className="space-y-1">
              <label className="text-[9px] text-slate-400">Total Expected Attendees:</label>
              <input
                type="number"
                value={eventConfig.totalAttendees}
                onChange={(e) => setEventConfig(prev => ({ ...prev, totalAttendees: Number(e.target.value) }))}
                className="w-full px-2.5 py-1.5 rounded-lg bg-slate-950 border border-slate-800 text-xs text-white font-bold outline-none"
              />
            </div>

            {/* ATTENDEE CATEGORY BREAKDOWN */}
            <div className="space-y-1.5 pt-1">
              <label className="text-[9px] text-slate-400">Category Distribution:</label>
              <div className="grid grid-cols-2 gap-2 text-[10px]">
                <div className="p-1.5 rounded bg-slate-950 border border-slate-800 flex justify-between items-center">
                  <span className="text-slate-400">Students:</span>
                  <input type="number" min="0" value={eventConfig.distribution.students} onChange={(e) => setEventConfig(prev => ({ ...prev, distribution: { ...prev.distribution, students: Math.max(0, Number(e.target.value)) } }))} className="w-16 px-1.5 py-0.5 rounded bg-slate-900 border border-slate-700 text-white text-[10px] text-right outline-none" />
                </div>
                <div className="p-1.5 rounded bg-slate-950 border border-slate-800 flex justify-between items-center">
                  <span className="text-slate-400">Faculty:</span>
                  <input type="number" min="0" value={eventConfig.distribution.faculty} onChange={(e) => setEventConfig(prev => ({ ...prev, distribution: { ...prev.distribution, faculty: Math.max(0, Number(e.target.value)) } }))} className="w-16 px-1.5 py-0.5 rounded bg-slate-900 border border-slate-700 text-white text-[10px] text-right outline-none" />
                </div>
                <div className="p-1.5 rounded bg-slate-950 border border-slate-800 flex justify-between items-center">
                  <span className="text-slate-400">Visitors:</span>
                  <input type="number" min="0" value={eventConfig.distribution.visitors} onChange={(e) => setEventConfig(prev => ({ ...prev, distribution: { ...prev.distribution, visitors: Math.max(0, Number(e.target.value)) } }))} className="w-16 px-1.5 py-0.5 rounded bg-slate-900 border border-slate-700 text-white text-[10px] text-right outline-none" />
                </div>
                <div className="p-1.5 rounded bg-slate-950 border border-slate-800 flex justify-between items-center">
                  <span className="text-slate-400">VIP:</span>
                  <input type="number" min="0" value={eventConfig.distribution.vip} onChange={(e) => setEventConfig(prev => ({ ...prev, distribution: { ...prev.distribution, vip: Math.max(0, Number(e.target.value)) } }))} className="w-16 px-1.5 py-0.5 rounded bg-slate-900 border border-slate-700 text-amber-300 text-[10px] text-right outline-none" />
                </div>
                <div className="p-1.5 rounded bg-slate-950 border border-slate-800 flex justify-between items-center">
                  <span className="text-slate-400">Staff:</span>
                  <input type="number" min="0" value={eventConfig.distribution.staff} onChange={(e) => setEventConfig(prev => ({ ...prev, distribution: { ...prev.distribution, staff: Math.max(0, Number(e.target.value)) } }))} className="w-16 px-1.5 py-0.5 rounded bg-slate-900 border border-slate-700 text-white text-[10px] text-right outline-none" />
                </div>
              </div>
            </div>
          </div>

          {/* 2. GATE RATIOS CONFIGURATION (Requirement 10!) */}
          <div className="p-3 rounded-xl bg-slate-900/90 border border-slate-800 space-y-2.5">
            <div className="text-[10px] text-cyan-400 uppercase font-bold tracking-wider">
              02. ENTRY GATE ALLOCATION (%)
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between text-[10px]">
                <span className="text-slate-300">Gate 1 (Main Avenue):</span>
                <span className="font-bold text-cyan-400">{eventConfig.gateRatio.gate1}%</span>
              </div>
              <div className="flex items-center justify-between text-[10px]">
                <span className="text-slate-300">Gate 2 (East Access):</span>
                <span className="font-bold text-cyan-400">{eventConfig.gateRatio.gate2}%</span>
              </div>
              <div className="flex items-center justify-between text-[10px]">
                <span className="text-slate-300">Gate 3 (Emergency Egress):</span>
                <span className="font-bold text-cyan-400">{eventConfig.gateRatio.gate3}%</span>
              </div>
            </div>
          </div>

          {/* 3. PARKING CONFIGURATION & IMPACT (Requirement 12 & 13!) */}
          <div className="p-3 rounded-xl bg-slate-900/90 border border-slate-800 space-y-2.5">
            <div className="text-[10px] text-amber-400 uppercase font-bold tracking-wider flex items-center justify-between">
              <span>03. PARKING CAPACITY & OVERFLOW</span>
              <span className={parkingAOcc >= 100 ? 'text-red-400 font-bold animate-pulse' : 'text-amber-400'}>
                {parkingAOcc}% FULL
              </span>
            </div>

            <div className="grid grid-cols-3 gap-1.5 text-[9.5px]">
              <div className="p-2 rounded bg-slate-950 border border-slate-800 text-center">
                <div className="text-slate-400">Parking A</div>
                <div className="font-bold text-white text-xs">{parkingConfig.parkingA.capacity} slots</div>
              </div>

              <div className="p-2 rounded bg-slate-950 border border-slate-800 text-center">
                <div className="text-slate-400">Parking B</div>
                <div className="font-bold text-white text-xs">{parkingConfig.parkingB.capacity} slots</div>
              </div>

              <div className="p-2 rounded bg-slate-950 border border-slate-800 text-center">
                <div className="text-slate-400">Parking C</div>
                <div className="font-bold text-white text-xs">{parkingConfig.parkingC.capacity} slots</div>
              </div>
            </div>
          </div>

          {/* START EVENT SIMULATION BUTTON */}
          <button
            onClick={handleStartEventSimulation}
            className="w-full py-3 rounded-xl bg-amber-600 hover:bg-amber-500 text-white font-bold flex items-center justify-center space-x-2 shadow-hud-amber transition-all text-xs"
          >
            <Play className="w-4 h-4 fill-white" />
            <span>START {eventConfig.totalAttendees} ATTENDEE CROWD SIMULATION</span>
          </button>
        </div>

      </div>
    </div>
  );
};
