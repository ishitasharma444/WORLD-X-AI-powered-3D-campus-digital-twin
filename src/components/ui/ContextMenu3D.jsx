import React from 'react';
import { useCampus } from '../../context/CampusContext';
import { Search, Ruler, Flame, AlertCircle, Bot, X } from 'lucide-react';

export const ContextMenu3D = () => {
  const { contextMenu, setContextMenu, setMeasureActive, triggerEmergency, runAiStrategy, setSelectedBuilding, BUILDINGS_DATA } = useCampus();

  if (!contextMenu.active) return null;

  const handleAction = (actionType) => {
    setContextMenu({ active: false, x: 0, y: 0, target: null });

    switch (actionType) {
      case 'INSPECT':
        // Focus Main Academic Block
        setSelectedBuilding(BUILDINGS_DATA?.[0]);
        break;
      case 'MEASURE':
        setMeasureActive(true);
        break;
      case 'SIMULATE':
        triggerEmergency('fire', 'Room 304 (Main Academic Block, Floor 3)');
        break;
      case 'UPDATE_STATUS':
        alert("Status update sent to World Model DB: Maintenance Flagged.");
        break;
      case 'ASK_AI':
        runAiStrategy("What is the operational status and risk level of this target zone?");
        break;
      default:
        break;
    }
  };

  return (
    <div 
      className="fixed z-50 font-mono select-none"
      style={{ top: `${contextMenu.y}px`, left: `${contextMenu.x}px` }}
    >
      <div className="w-56 p-2 rounded-xl glass-panel border border-cyan-500/50 shadow-2xl space-y-1 bg-slate-950/90 text-xs">
        <div className="flex items-center justify-between px-2 py-1 border-b border-slate-800 text-[10px] text-slate-400 font-bold">
          <span>3D SPATIAL ACTIONS</span>
          <button onClick={() => setContextMenu({ active: false, x: 0, y: 0, target: null })} className="hover:text-white">
            <X className="w-3 h-3" />
          </button>
        </div>

        <button 
          onClick={() => handleAction('INSPECT')}
          className="w-full px-2.5 py-1.5 rounded-lg hover:bg-slate-900 text-slate-200 hover:text-cyan-400 flex items-center space-x-2 transition-colors"
        >
          <Search className="w-3.5 h-3.5 text-cyan-400" />
          <span>INSPECT ASSET</span>
        </button>

        <button 
          onClick={() => handleAction('MEASURE')}
          className="w-full px-2.5 py-1.5 rounded-lg hover:bg-slate-900 text-slate-200 hover:text-pink-400 flex items-center space-x-2 transition-colors"
        >
          <Ruler className="w-3.5 h-3.5 text-pink-400" />
          <span>MEASURE DISTANCE</span>
        </button>

        <button 
          onClick={() => handleAction('SIMULATE')}
          className="w-full px-2.5 py-1.5 rounded-lg hover:bg-slate-900 text-slate-200 hover:text-red-400 flex items-center space-x-2 transition-colors"
        >
          <Flame className="w-3.5 h-3.5 text-red-400" />
          <span>SIMULATE INCIDENT</span>
        </button>

        <button 
          onClick={() => handleAction('UPDATE_STATUS')}
          className="w-full px-2.5 py-1.5 rounded-lg hover:bg-slate-900 text-slate-200 hover:text-amber-400 flex items-center space-x-2 transition-colors"
        >
          <AlertCircle className="w-3.5 h-3.5 text-amber-400" />
          <span>UPDATE STATUS</span>
        </button>

        <button 
          onClick={() => handleAction('ASK_AI')}
          className="w-full px-2.5 py-1.5 rounded-lg hover:bg-slate-900 text-slate-200 hover:text-emerald-400 flex items-center space-x-2 transition-colors"
        >
          <Bot className="w-3.5 h-3.5 text-emerald-400" />
          <span>ASK AI COMMAND</span>
        </button>
      </div>
    </div>
  );
};
