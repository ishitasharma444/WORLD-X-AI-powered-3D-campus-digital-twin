import React, { useState } from 'react';
import { useCampus } from '../../context/CampusContext';
import { Search, Eye, EyeOff, Building, MapPin, Layers, Users, Car, AlertTriangle, ShieldCheck, Activity } from 'lucide-react';

export const LeftDock = () => {
  const { layersState, toggleLayer, parkingState, gatesState } = useCampus();
  const [navSelected, setNavSelected] = useState('overview');
  const [searchQuery, setSearchQuery] = useState('');

  const navItems = [
    { id: 'overview', label: 'Overview', icon: Building },
    { id: 'buildings', label: 'All Buildings', icon: Layers },
    { id: 'floors', label: 'Floor Maps', icon: Layers },
    { id: 'facilities', label: 'Facilities', icon: MapPin },
    { id: 'roads', label: 'Roads & Gates', icon: Activity },
    { id: 'parking', label: 'Parking Areas', icon: Car },
    { id: 'spaces', label: 'Open Spaces', icon: MapPin },
  ];

  const layersList = [
    { id: 'buildings', label: 'Buildings' },
    { id: 'floors', label: 'Floors' },
    { id: 'rooms', label: 'Rooms' },
    { id: 'people', label: 'People' },
    { id: 'vehicles', label: 'Vehicles' },
    { id: 'heatmap', label: 'Heatmap' },
  ];

  const parkingAOcc = parkingState?.[0]?.occupied || 72;

  return (
    <aside className="absolute top-20 left-4 bottom-4 z-20 w-72 font-mono select-none flex flex-col space-y-3 overflow-y-auto pr-1">
      <div className="p-3.5 rounded-2xl glass-panel border border-slate-800 shadow-2xl bg-[#0c0f17]/95 space-y-3.5 text-xs">
        
        {/* NSUT CAMPUS HEADER CARD (Exact Reference Image 1!) */}
        <div className="p-3 rounded-xl bg-slate-900/90 border border-slate-800 space-y-1.5">
          <div className="flex items-center space-x-2.5">
            <div className="w-8 h-8 rounded-full bg-red-950 border border-red-500/60 flex items-center justify-center text-red-400 font-bold text-xs shrink-0 shadow-hud-red">
              🏛️
            </div>
            <div>
              <div className="font-bold text-white text-xs leading-none">NSUT Campus</div>
              <div className="text-[10px] text-slate-400 leading-tight">Netaji Subhas University of Technology</div>
            </div>
          </div>
          <div className="text-[9.5px] text-slate-400 leading-relaxed border-t border-slate-800/60 pt-1.5">
            Azad Hind Fauj Marg, Sector-3, Dwarka, New Delhi - 110078
          </div>
          <div className="text-[9.5px] text-cyan-400 font-bold">
            Campus Area: 145 Acres
          </div>
        </div>

        {/* SEARCH INPUT */}
        <div className="relative">
          <Search className="w-3.5 h-3.5 text-slate-500 absolute left-3 top-2.5" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search buildings, rooms..."
            className="w-full pl-8 pr-3 py-1.5 rounded-xl bg-slate-900 border border-slate-800 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-red-500/50"
          />
        </div>

        {/* CAMPUS NAVIGATION MENU */}
        <div className="space-y-1">
          <div className="text-[10px] text-slate-400 uppercase font-bold tracking-wider">CAMPUS NAVIGATION</div>
          <div className="space-y-1">
            {navItems.map((item) => {
              const IconComp = item.icon;
              const isSel = navSelected === item.id;

              return (
                <button
                  key={item.id}
                  onClick={() => setNavSelected(item.id)}
                  className={`w-full px-3 py-1.5 rounded-xl text-xs font-bold text-left flex items-center space-x-2 transition-all ${
                    isSel 
                      ? 'bg-gradient-to-r from-red-900 to-red-950 text-white border border-red-500/60 shadow-hud-red' 
                      : 'text-slate-400 hover:text-white hover:bg-slate-900/80'
                  }`}
                >
                  <IconComp className={`w-3.5 h-3.5 ${isSel ? 'text-red-400' : 'text-slate-500'}`} />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* LAYERS VISIBILITY TOGGLES (Eye Icons!) */}
        <div className="space-y-1.5 pt-2 border-t border-slate-800">
          <div className="text-[10px] text-slate-400 uppercase font-bold tracking-wider">LAYERS</div>
          <div className="space-y-1">
            {layersList.map((lyr) => {
              const isVisible = layersState[lyr.id];

              return (
                <div
                  key={lyr.id}
                  onClick={() => toggleLayer(lyr.id)}
                  className="px-2.5 py-1 rounded-lg bg-slate-900/70 hover:bg-slate-800 text-slate-300 flex items-center justify-between text-xs cursor-pointer transition-colors"
                >
                  <span>{lyr.label}</span>
                  {isVisible ? (
                    <Eye className="w-3.5 h-3.5 text-cyan-400" />
                  ) : (
                    <EyeOff className="w-3.5 h-3.5 text-slate-600" />
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* CAMPUS STATUS HUD METRICS (Exact Reference Image 1!) */}
        <div className="space-y-2 pt-2 border-t border-slate-800">
          <div className="text-[10px] text-slate-400 uppercase font-bold tracking-wider">CAMPUS STATUS</div>
          <div className="space-y-1 text-[11px]">
            <div className="flex items-center justify-between">
              <span className="text-slate-400">Buildings</span>
              <span className="font-bold text-white">12</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-slate-400">Operational</span>
              <span className="font-bold text-emerald-400">10</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-slate-400">Maintenance</span>
              <span className="font-bold text-amber-400">1</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-slate-400">Construction</span>
              <span className="font-bold text-purple-400">1</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-slate-400">Gates Open</span>
              <span className="font-bold text-emerald-400">{gatesState[0]?.status === 'CLOSED' ? '3 / 4' : '4 / 4'}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-slate-400">Parking Occupancy</span>
              <span className={parkingAOcc >= 100 ? 'font-bold text-red-400 animate-pulse' : 'font-bold text-cyan-400'}>{parkingAOcc}%</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-slate-400">Current Population</span>
              <span className="font-bold text-white">3,742</span>
            </div>
            <div className="flex items-center justify-between pt-1">
              <span className="text-slate-400">Active Event</span>
              <span className="px-2 py-0.5 rounded text-[9px] font-bold bg-amber-950 text-amber-400 border border-amber-500/40">Tech Fest 2026</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-slate-400">Risk Level</span>
              <span className="px-2 py-0.5 rounded text-[9px] font-bold bg-amber-950 text-amber-400 border border-amber-500/40">MODERATE</span>
            </div>
          </div>
        </div>

      </div>
    </aside>
  );
};
