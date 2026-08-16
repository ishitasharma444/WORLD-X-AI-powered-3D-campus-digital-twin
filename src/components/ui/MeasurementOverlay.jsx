import React from 'react';
import { useCampus } from '../../context/CampusContext';
import { Ruler, RefreshCw, X, Info } from 'lucide-react';

export const MeasurementOverlay = () => {
  const { measureActive, setMeasureActive, measurePoints, setMeasurePoints, measuredDistance, setMeasuredDistance } = useCampus();

  if (!measureActive) return null;

  return (
    <div className="absolute top-20 right-4 z-20 w-80 font-mono select-none">
      <div className="p-4 rounded-2xl glass-panel border border-pink-500/40 shadow-2xl space-y-4">
        
        {/* HEADER */}
        <div className="flex items-center justify-between pb-3 border-b border-slate-800">
          <div className="flex items-center space-x-2 text-pink-400">
            <Ruler className="w-5 h-5" />
            <span className="font-bold text-white text-sm">3D SPATIAL MEASURE</span>
          </div>
          <button 
            onClick={() => setMeasureActive(false)}
            className="p-1 rounded-lg hover:bg-slate-800 text-slate-400 hover:text-white"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* INSTRUCTIONS */}
        <div className="p-3 rounded-xl bg-slate-900/90 border border-slate-800 text-xs text-slate-300 leading-relaxed">
          {measurePoints.length === 0 && "📍 Click first point in 3D canvas..."}
          {measurePoints.length === 1 && "📍 Click second point to measure distance..."}
          {measurePoints.length === 2 && "✅ Measurement complete! View 3D line badge above."}
        </div>

        {/* METRICS RESULT */}
        {measuredDistance && (
          <div className="p-4 rounded-xl bg-pink-950/40 border border-pink-500/50 space-y-2 text-xs">
            <div className="text-pink-300 font-bold uppercase text-[10px]">MEASURED DISTANCE</div>
            <div className="text-3xl font-extrabold text-white font-mono">{measuredDistance} m</div>

            <div className="grid grid-cols-2 gap-2 text-[10px] text-slate-300 pt-2 border-t border-pink-900/40">
              <div>Est. Room Area: <span className="text-white font-bold">45.0 m²</span></div>
              <div>Est. Volume: <span className="text-white font-bold">144.0 m³</span></div>
            </div>
          </div>
        )}

        <div className="p-2 rounded-lg bg-amber-950/40 border border-amber-500/30 text-[10px] text-amber-300 flex items-center space-x-1.5">
          <Info className="w-3.5 h-3.5 shrink-0" />
          <span>Estimated / Demo Geometry Watermark</span>
        </div>

        <button
          onClick={() => { setMeasurePoints([]); setMeasuredDistance(null); }}
          className="w-full py-2 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-300 text-xs font-bold flex items-center justify-center space-x-2"
        >
          <RefreshCw className="w-3.5 h-3.5 text-pink-400" />
          <span>RESET MEASUREMENT POINTS</span>
        </button>
      </div>
    </div>
  );
};
