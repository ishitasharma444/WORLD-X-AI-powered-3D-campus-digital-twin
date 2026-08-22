import React from 'react';
import { useCampus } from '../../context/CampusContext';
import { Building2, Calendar, ShieldAlert, Wrench, BarChart2, Bot, Sun, Moon, Bell } from 'lucide-react';

export const TopNavbar = () => {
  const { activeMode, setActiveMode, theme, setTheme, clockString, ui, setUi } = useCampus();

  const modes = [
    { id: 'campus', label: 'CAMPUS', icon: Building2 },
    { id: 'events', label: 'EVENTS', icon: Calendar },
    { id: 'emergency', label: 'EMERGENCY', icon: ShieldAlert },
    { id: 'maintenance', label: 'MAINTENANCE', icon: Wrench },
    { id: 'analytics', label: 'ANALYTICS', icon: BarChart2 },
    { id: 'ai', label: 'AI COMMAND', icon: Bot },
  ];

  return (
    <header className="absolute top-0 left-0 right-0 z-30 h-16 bg-[#0c0f17]/95 border-b border-slate-800/80 px-4 flex items-center justify-between font-mono select-none shadow-2xl backdrop-blur-md">
      
      {/* BRAND LOGO & TITLE */}
      <div className="flex items-center space-x-3">
        <div className="p-2 rounded-xl bg-gradient-to-br from-red-600 to-red-950 border border-red-500/40 text-white shadow-hud-red">
          <Building2 className="w-5 h-5 animate-pulse" />
        </div>
        <div>
          <div className="flex items-center space-x-2">
            <span className="font-extrabold text-white text-lg tracking-wider font-sans">WORLD-X</span>
            <span className="text-[10px] px-1.5 py-0.5 rounded bg-red-950 text-red-400 font-bold border border-red-500/40">3D TWIN</span>
          </div>
          <div className="text-[10px] text-slate-400 font-mono tracking-tight">AI CAMPUS DIGITAL TWIN</div>
        </div>
      </div>

      {/* MODE TABS (Reference Image Pill Container!) */}
      <nav className="flex items-center space-x-1.5 p-1 rounded-2xl bg-[#141824] border border-slate-800">
        {modes.map((mode) => {
          const IconComp = mode.icon;
          const isActive = activeMode === mode.id;

          return (
            <button
              key={mode.id}
              onClick={() => setActiveMode(mode.id)}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center space-x-2 ${
                isActive
                  ? 'bg-gradient-to-r from-red-900 to-red-950 text-white border border-red-500/60 shadow-hud-red'
                  : 'text-slate-400 hover:text-white hover:bg-slate-900'
              }`}
            >
              <IconComp className={`w-3.5 h-3.5 ${isActive ? 'text-red-400' : 'text-slate-400'}`} />
              <span>{mode.label}</span>
            </button>
          );
        })}
      </nav>

      {/* RIGHT CONTROLS: THEME, NOTIFICATION, USER AVATAR, CLOCK */}
      <div className="flex items-center space-x-4">
        {/* DARK / LIGHT TOGGLE PILL */}
        <div className="flex items-center p-1 rounded-xl bg-[#141824] border border-slate-800 text-[10px] font-bold">
          <button
            onClick={() => setTheme('dark')}
            className={`px-2 py-1 rounded-lg transition-colors ${theme === 'dark' ? 'bg-red-950 text-white border border-red-500/40' : 'text-slate-400'}`}
          >
            DARK
          </button>
          <button
            onClick={() => setTheme('light')}
            className={`px-2 py-1 rounded-lg transition-colors ${theme === 'light' ? 'bg-slate-200 text-slate-900 font-bold' : 'text-slate-400'}`}
          >
            LIGHT
          </button>
        </div>

        {/* NOTIFICATION BELL WITH BADGE 12 */}
        <div className="relative cursor-pointer p-2 rounded-xl bg-[#141824] hover:bg-slate-800 border border-slate-800 text-slate-300 transition-colors">
          <Bell className="w-4 h-4" />
          <span className="absolute -top-1 -right-1 px-1.5 py-0.2 rounded-full text-[9px] font-bold bg-red-600 text-white border border-red-400 shadow-hud-red">
            12
          </span>
        </div>

        {/* ADMIN USER AVATAR */}
        <div className="flex items-center space-x-2 pl-2 border-l border-slate-800">
          <div className="relative">
            <img 
              src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80" 
              alt="Admin" 
              className="w-8 h-8 rounded-full border border-red-500/60 object-cover"
            />
            <span className="absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full bg-emerald-500 border border-slate-950" />
          </div>
          <div className="hidden lg:block text-left">
            <div className="text-xs font-bold text-white leading-none">Admin</div>
            <div className="text-[9px] text-slate-400 leading-tight">Superuser</div>
          </div>
        </div>

        {/* LIVE CLOCK & DATE */}
        <div className="text-right text-[11px] font-mono font-bold text-slate-300 leading-tight pl-2 border-l border-slate-800">
          <div className="text-white">{clockString.split('|')[0]}</div>
          <div className="text-[9px] text-slate-400">{clockString.split('|')[1]}</div>
        </div>

        {/* MAP FOCUS TOGGLE */}
        <button
          onClick={() => setUi(prev => ({ ...prev, mapFocus: !prev.mapFocus }))}
          className={`px-2 py-1.5 rounded-lg border text-[10px] font-bold transition-all ${ui.mapFocus ? 'bg-cyan-950 text-cyan-300 border-cyan-500' : 'bg-slate-900 text-slate-400 border-slate-800 hover:text-white'}`}
        >
          {ui.mapFocus ? 'EXIT FOCUS' : 'MAP FOCUS'}
        </button>

        {/* RIGHT PANEL COLLAPSE */}
        <button
          onClick={() => setUi(prev => ({ ...prev, rightCollapsed: !prev.rightCollapsed }))}
          className={`px-2 py-1.5 rounded-lg border text-[10px] font-bold transition-all ${ui.rightCollapsed ? 'bg-amber-950 text-amber-300 border-amber-500' : 'bg-slate-900 text-slate-400 border-slate-800 hover:text-white'}`}
        >
          {ui.rightCollapsed ? '◀ PANEL' : 'PANEL ▶'}
        </button>
      </div>
    </header>
  );
};
