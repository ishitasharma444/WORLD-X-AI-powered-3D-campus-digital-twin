import React from 'react';
import { useCampus } from '../../context/CampusContext';
import { Play, Pause, RotateCcw, Clock, Send, ChevronDown } from 'lucide-react';

export const TimelineBar = () => {
  const { timeline, setTimeline, whatIfInput, setWhatIfInput, runAiStrategy } = useCampus();

  const togglePlay = () => {
    setTimeline(prev => ({ ...prev, isPlaying: !prev.isPlaying }));
  };

  const resetTimeline = () => {
    setTimeline(prev => ({ ...prev, currentTime: 0, isPlaying: false }));
  };

  const changeSpeed = (s) => {
    setTimeline(prev => ({ ...prev, speed: s }));
  };

  const formatSimulationTime = (secs) => {
    // Offset for cinematic simulation time 01:30:45
    const baseSeconds = 5445 + secs;
    const h = Math.floor(baseSeconds / 3600);
    const m = Math.floor((baseSeconds % 3600) / 60);
    const s = Math.floor(baseSeconds % 60);
    return `${h.toString().padStart(2, '0')}:${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  const milestones = [
    { time: 0, label: '00:00 Incident Detected' },
    { time: 20, label: '00:20 Fire Started' },
    { time: 45, label: '00:45 Smoke Spreading' },
    { time: 70, label: '01:10 Staircase A Unsafe' },
    { time: 80, label: '01:20 Plan A Activated' },
    { time: 90, label: '01:30 Staircase B Blocked' },
    { time: 91, label: '01:31 Plan A Compromised' },
    { time: 93, label: '01:33 Plan B Generated' },
    { time: 100, label: '01:40 Evacuation Rerouted' },
  ];

  const handleRunWhatIf = () => {
    if (!whatIfInput.trim()) return;
    runAiStrategy(`What if ${whatIfInput}?`);
  };

  return (
    <div className="absolute bottom-4 left-80 right-96 z-20 font-mono select-none flex items-stretch space-x-3">
      
      {/* 1. SIMULATION TIME BOX (Left Box Reference Image 1!) */}
      <div className="p-3 rounded-2xl glass-panel border border-slate-800 bg-[#0c0f17]/95 shadow-2xl flex flex-col justify-between w-40 shrink-0">
        <div className="text-[9px] text-slate-400 uppercase font-bold tracking-wider">SIMULATION TIME</div>
        <div className="text-sm font-bold text-white font-mono tracking-tight">
          {formatSimulationTime(timeline.currentTime)}
        </div>
        <div className="flex items-center justify-between text-[10px] text-cyan-400 font-bold border-t border-slate-800 pt-1">
          <span>Speed</span>
          <span className="flex items-center space-x-1">
            <span>{timeline.speed}x</span>
            <ChevronDown className="w-3 h-3 text-slate-500" />
          </span>
        </div>
      </div>

      {/* 2. TIMELINE SCRUBBER & PLAY CONTROLS (Center Box Reference Image 1!) */}
      <div className="flex-1 p-3 rounded-2xl glass-panel border border-slate-800 bg-[#0c0f17]/95 shadow-2xl flex flex-col justify-between space-y-2">
        
        {/* TOP ROW: LABEL & PLAY BUTTONS */}
        <div className="flex items-center justify-between text-xs">
          <div className="text-[10px] text-slate-400 font-bold tracking-wider uppercase flex items-center space-x-1.5">
            <Clock className="w-3.5 h-3.5 text-cyan-400" />
            <span>TIMELINE</span>
          </div>

          <div className="flex items-center space-x-1.5">
            <button
              onClick={togglePlay}
              className="px-2.5 py-1 rounded-lg bg-red-950 hover:bg-red-900 border border-red-500/50 text-red-300 font-bold text-[10px] flex items-center space-x-1 transition-all"
            >
              {timeline.isPlaying ? <Pause className="w-3.5 h-3.5 fill-red-300" /> : <Play className="w-3.5 h-3.5 fill-red-300" />}
              <span>{timeline.isPlaying ? 'Pause' : 'Play'}</span>
            </button>

            {[2, 4].map(s => (
              <button
                key={s}
                onClick={() => changeSpeed(s)}
                className={`px-2 py-1 rounded-lg text-[10px] font-bold border transition-all ${
                  timeline.speed === s 
                    ? 'bg-red-600 text-white border-red-500 shadow-hud-red' 
                    : 'bg-slate-900 text-slate-400 border-slate-800 hover:text-white'
                }`}
              >
                {s}x
              </button>
            ))}

            <button
              onClick={resetTimeline}
              className="px-2 py-1 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-400 hover:text-white text-[10px] font-bold transition-colors"
            >
              Reset
            </button>
          </div>
        </div>

        {/* CENTER SCRUBBER RANGE SLIDER WITH RED PROGRESS LINE */}
        <div className="space-y-1">
          <input
            type="range"
            min="0"
            max={timeline.maxTime}
            value={timeline.currentTime}
            onChange={(e) => setTimeline(prev => ({ ...prev, currentTime: Number(e.target.value) }))}
            className="w-full h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-red-500"
          />

          {/* 9 MILESTONE LABELS ROW */}
          <div className="flex justify-between text-[8px] text-slate-500 px-0.5 pt-0.5 font-mono">
            {milestones.map((m, idx) => (
              <span 
                key={idx}
                className={timeline.currentTime >= m.time ? 'text-red-400 font-bold' : ''}
              >
                {m.label.split(' ')[0]}
              </span>
            ))}
          </div>
        </div>

      </div>

      {/* 3. WHAT IF SCENARIO BOX (Right Box Reference Image 1!) */}
      <div className="p-3 rounded-2xl glass-panel border border-slate-800 bg-[#0c0f17]/95 shadow-2xl flex flex-col justify-between w-52 shrink-0 space-y-1.5">
        <div className="text-[9px] text-slate-400 uppercase font-bold tracking-wider">WHAT IF SCENARIO</div>
        
        <input
          type="text"
          value={whatIfInput}
          onChange={(e) => setWhatIfInput(e.target.value)}
          placeholder="e.g. Gate 1 Closed"
          className="w-full px-2.5 py-1.5 rounded-xl bg-slate-900 border border-slate-800 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-red-500/50 font-mono"
        />

        <button
          onClick={handleRunWhatIf}
          className="w-full py-1.5 rounded-xl bg-gradient-to-r from-red-900 to-red-950 hover:from-red-800 hover:to-red-900 border border-red-500/60 text-white font-bold text-[10px] transition-all shadow-hud-red"
        >
          Run Scenario
        </button>
      </div>

    </div>
  );
};
