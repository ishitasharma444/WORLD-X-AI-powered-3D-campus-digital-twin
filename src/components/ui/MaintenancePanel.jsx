import React from 'react';
import { useCampus } from '../../context/CampusContext';
import { Wrench, CheckCircle2, AlertTriangle, XCircle, Shield } from 'lucide-react';

export const MaintenancePanel = () => {
  const { maintenanceItems, updateMaintenanceStatus, gatesState, toggleGateStatus } = useCampus();

  const statusOptions = ['AVAILABLE', 'MAINTENANCE', 'CLOSED', 'BLOCKED', 'OUT OF SERVICE'];

  const getStatusColor = (status) => {
    if (status === 'AVAILABLE' || status === 'OPEN') return 'text-emerald-400 border-emerald-500/40 bg-emerald-950/40';
    if (status === 'MAINTENANCE' || status === 'BLOCKED') return 'text-amber-400 border-amber-500/40 bg-amber-950/40';
    return 'text-red-400 border-red-500/40 bg-red-950/40';
  };

  return (
    <div className="absolute top-20 right-4 z-20 w-80 font-mono select-none">
      <div className="p-4 rounded-2xl glass-panel border border-emerald-500/30 shadow-2xl space-y-4 max-h-[calc(100vh-120px)] overflow-y-auto">
        
        {/* HEADER */}
        <div className="flex items-center justify-between pb-3 border-b border-slate-800">
          <div className="flex items-center space-x-2 text-emerald-400">
            <Wrench className="w-5 h-5" />
            <span className="font-bold text-white text-sm">SPATIAL MAINTENANCE</span>
          </div>
          <span className="px-2 py-0.5 rounded text-[9px] bg-emerald-950 text-emerald-300 border border-emerald-500/40 font-bold">
            WORLD STATE PERSISTED
          </span>
        </div>

        {/* CAMPUS GATES CONTROL */}
        <div className="space-y-2">
          <div className="text-[10px] text-slate-400 uppercase font-bold">CAMPUS ACCESS GATES</div>
          <div className="space-y-2">
            {gatesState.map((gate) => (
              <div key={gate.id} className="p-3 rounded-xl bg-slate-900/80 border border-slate-800 flex items-center justify-between text-xs">
                <div>
                  <div className="font-bold text-white">{gate.name}</div>
                  <div className="text-[10px] text-slate-400">{gate.type}</div>
                </div>
                <button
                  onClick={() => toggleGateStatus(gate.id)}
                  className={`px-3 py-1.5 rounded-lg font-bold border text-xs transition-all ${
                    gate.status === 'OPEN'
                      ? 'bg-emerald-950 text-emerald-300 border-emerald-500/50 shadow-hud-green'
                      : 'bg-red-950 text-red-300 border-red-500/50 shadow-hud-red'
                  }`}
                >
                  {gate.status === 'OPEN' ? 'OPEN (CLICK TO CLOSE)' : 'CLOSED (PHYSICALLY BARRED)'}
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* ASSETS MAINTENANCE LIST */}
        <div className="space-y-2">
          <div className="text-[10px] text-slate-400 uppercase font-bold">INFRASTRUCTURE ASSET STATES</div>
          <div className="space-y-2 max-h-56 overflow-y-auto">
            {maintenanceItems.map((item) => (
              <div key={item.id} className="p-3 rounded-xl bg-slate-900/80 border border-slate-800 space-y-2 text-xs">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-white">{item.asset}</span>
                  <span className={`px-2 py-0.5 rounded text-[10px] border ${getStatusColor(item.status)}`}>
                    {item.status}
                  </span>
                </div>
                
                {/* SELECT NEXT STATUS */}
                <div className="flex flex-wrap gap-1 pt-1">
                  {statusOptions.map((st) => (
                    <button
                      key={st}
                      onClick={() => updateMaintenanceStatus(item.id, st)}
                      className={`px-2 py-1 rounded text-[9px] border transition-colors ${
                        item.status === st
                          ? 'bg-slate-700 text-white font-bold border-slate-500'
                          : 'bg-slate-950 text-slate-400 border-slate-900 hover:text-white'
                      }`}
                    >
                      {st}
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
