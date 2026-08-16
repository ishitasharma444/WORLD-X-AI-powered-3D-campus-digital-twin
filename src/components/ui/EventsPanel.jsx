import React from 'react';
import { useCampus } from '../../context/CampusContext';
import { Calendar, Users, MapPin, AlertTriangle, ShieldCheck, Play, Car, ArrowRight } from 'lucide-react';

export const EventsPanel = () => {
  const { 
    eventConfig, setEventConfig,
    parkingConfig, setParkingConfig,
    triggerTechFestEvent, parkingState
  } = useCampus();

  const parkingAOcc = parkingState?.[0]?.occupied || 72;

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
                <div className="p-1.5 rounded bg-slate-950 border border-slate-800 flex justify-between">
                  <span className="text-slate-400">Students:</span>
                  <span className="font-bold text-white">{eventConfig.distribution.students}</span>
                </div>
                <div className="p-1.5 rounded bg-slate-950 border border-slate-800 flex justify-between">
                  <span className="text-slate-400">Faculty:</span>
                  <span className="font-bold text-white">{eventConfig.distribution.faculty}</span>
                </div>
                <div className="p-1.5 rounded bg-slate-950 border border-slate-800 flex justify-between">
                  <span className="text-slate-400">Visitors:</span>
                  <span className="font-bold text-white">{eventConfig.distribution.visitors}</span>
                </div>
                <div className="p-1.5 rounded bg-slate-950 border border-slate-800 flex justify-between">
                  <span className="text-slate-400">VIP:</span>
                  <span className="font-bold text-amber-300">{eventConfig.distribution.vip}</span>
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
