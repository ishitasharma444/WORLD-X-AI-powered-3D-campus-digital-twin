import React from 'react';
import { useCampus } from '../../context/CampusContext';
import { Shield, Sparkles, Box, Flame, Users, Activity, ChevronRight, Play } from 'lucide-react';

export const LandingPage = () => {
  const { setAppPhase, triggerEmergency } = useCampus();

  return (
    <div className="relative w-full h-screen bg-[#090b10] text-slate-100 overflow-y-auto scanlines font-sans">
      {/* Sci-Fi Ambient Glows */}
      <div className="absolute top-0 left-1/4 w-[600px] h-[600px] bg-red-600/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-[600px] h-[600px] bg-cyan-600/10 rounded-full blur-[140px] pointer-events-none" />

      {/* Top Header */}
      <header className="max-w-7xl mx-auto px-6 py-6 flex items-center justify-between relative z-10">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-red-600 to-red-900 flex items-center justify-center shadow-hud-red border border-red-500/40">
            <Box className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-xl font-bold tracking-wider font-mono bg-gradient-to-r from-white via-slate-200 to-red-400 bg-clip-text text-transparent">
              WORLD-X
            </h1>
            <p className="text-[10px] text-slate-400 tracking-widest uppercase font-mono">Spatial Digital Twin OS</p>
          </div>
        </div>

        <div className="flex items-center space-x-4">
          <div className="px-3 py-1 rounded-full border border-cyan-500/30 bg-cyan-950/30 text-cyan-400 text-xs font-mono flex items-center space-x-2">
            <span className="w-2 h-2 rounded-full bg-cyan-400 animate-ping" />
            <span>NSUT DWARKA CAMPUS MODEL READY</span>
          </div>
          <button 
            onClick={() => setAppPhase('initializing')}
            className="px-5 py-2.5 rounded-lg bg-gradient-to-r from-red-600 to-red-800 hover:from-red-500 hover:to-red-700 text-white font-mono text-sm font-semibold shadow-hud-red transition-all duration-300 transform hover:scale-105 flex items-center space-x-2 border border-red-400/30"
          >
            <span>LAUNCH PLATFORM</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </header>

      {/* Hero Section */}
      <main className="max-w-7xl mx-auto px-6 pt-12 pb-20 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <div className="inline-flex items-center space-x-2 px-3 py-1.5 rounded-full border border-red-500/40 bg-red-950/40 text-red-300 text-xs font-mono">
              <Sparkles className="w-4 h-4 text-red-400" />
              <span>NEXT-GEN SPATIAL COMPUTING & AI SIMULATION</span>
            </div>

            <h2 className="text-4xl md:text-6xl font-extrabold tracking-tight text-white leading-tight font-sans">
              Your Campus. <br />
              <span className="bg-gradient-to-r from-red-500 via-rose-400 to-amber-300 bg-clip-text text-transparent">
                Alive in 3D.
              </span> <br />
              Intelligent by AI.
            </h2>

            <p className="text-slate-300 text-lg leading-relaxed font-light">
              WORLD-X transforms Netaji Subhas University of Technology (NSUT Dwarka) into a real-time living spatial twin. Predict crowd surges, simulate fire evacuations, monitor 145 acres of infrastructure, and automate multi-agent response strategies.
            </p>

            <div className="flex flex-wrap gap-4 pt-4">
              <button 
                onClick={() => setAppPhase('initializing')}
                className="px-7 py-3.5 rounded-xl bg-red-600 hover:bg-red-500 text-white font-mono font-bold shadow-hud-red transition-all transform hover:-translate-y-0.5 flex items-center space-x-3 text-base border border-red-400/40"
              >
                <Box className="w-5 h-5" />
                <span>ENTER DIGITAL TWIN</span>
              </button>

              <button 
                onClick={() => {
                  setAppPhase('workspace');
                  triggerEmergency('fire', 'Classroom 204 (Main Academic Block)');
                }}
                className="px-6 py-3.5 rounded-xl bg-slate-900/90 hover:bg-slate-800 border border-slate-700/80 text-cyan-400 font-mono font-medium transition-all flex items-center space-x-3 text-base"
              >
                <Play className="w-5 h-5 text-red-400 fill-red-400" />
                <span>WATCH SIMULATION DEMO</span>
              </button>
            </div>

            {/* Quick Metrics */}
            <div className="grid grid-cols-3 gap-4 pt-8 border-t border-slate-800/80 font-mono">
              <div className="bg-slate-900/50 p-4 rounded-xl border border-slate-800">
                <div className="text-2xl font-bold text-white">145 Acres</div>
                <div className="text-xs text-slate-400 uppercase tracking-wider">NSUT Campus Area</div>
              </div>
              <div className="bg-slate-900/50 p-4 rounded-xl border border-slate-800">
                <div className="text-2xl font-bold text-cyan-400">G+4 Mesh</div>
                <div className="text-xs text-slate-400 uppercase tracking-wider">X-Ray Cutaways</div>
              </div>
              <div className="bg-slate-900/50 p-4 rounded-xl border border-slate-800">
                <div className="text-2xl font-bold text-red-400">Multi-Agent</div>
                <div className="text-xs text-slate-400 uppercase tracking-wider">Gemini + Grok AI</div>
              </div>
            </div>
          </div>

          {/* Interactive Feature Mockup Frame */}
          <div className="relative">
            <div className="absolute -inset-1 rounded-2xl bg-gradient-to-r from-red-600/40 to-cyan-500/40 blur-xl opacity-75 animate-pulse-glow" />
            <div className="relative rounded-2xl bg-slate-950 border border-slate-800 overflow-hidden shadow-2xl p-6 space-y-4">
              <div className="flex items-center justify-between pb-4 border-b border-slate-800 font-mono text-xs text-slate-400">
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 rounded-full bg-red-500" />
                  <div className="w-3 h-3 rounded-full bg-amber-500" />
                  <div className="w-3 h-3 rounded-full bg-green-500" />
                  <span className="text-slate-300 ml-2">NSUT DWARKA 3D PLATFORM</span>
                </div>
                <span className="text-cyan-400">FPS: 60 | WebGL 2.0</span>
              </div>

              <div className="h-64 rounded-xl bg-gradient-to-br from-slate-900 via-slate-950 to-red-950/40 border border-slate-800/80 p-6 flex flex-col justify-between relative overflow-hidden">
                <div className="absolute inset-0 cyber-grid-overlay opacity-30 pointer-events-none" />
                
                <div className="flex items-start justify-between relative z-10">
                  <div className="bg-slate-900/90 border border-cyan-500/40 px-3 py-1.5 rounded text-xs font-mono text-cyan-300">
                    📍 MAIN ACADEMIC BLOCK (G+4)
                  </div>
                  <div className="bg-red-950/90 border border-red-500/60 px-3 py-1.5 rounded text-xs font-mono text-red-300 flex items-center space-x-1.5">
                    <Flame className="w-3.5 h-3.5 animate-bounce" />
                    <span>EMERGENCY SIMULATION ACTIVE</span>
                  </div>
                </div>

                <div className="space-y-2 relative z-10">
                  <div className="text-xs font-mono text-slate-400">RESPONSE JUDGE AI RATIONALE:</div>
                  <div className="p-3 rounded-lg bg-slate-900/90 border border-slate-800 text-xs text-slate-200 font-mono leading-relaxed">
                    "Gemini & Grok independently evaluated Stairwell B. Smoke congestion detected. Diverting 4,000 attendees to Emergency Gate 3 via West Wing."
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 pt-2 text-xs font-mono">
                <button 
                  onClick={() => setAppPhase('initializing')}
                  className="p-3 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-200 flex items-center justify-between"
                >
                  <span className="flex items-center space-x-2">
                    <Users className="w-4 h-4 text-cyan-400" />
                    <span>Event Command</span>
                  </span>
                  <ChevronRight className="w-4 h-4 text-slate-500" />
                </button>

                <button 
                  onClick={() => setAppPhase('initializing')}
                  className="p-3 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-200 flex items-center justify-between"
                >
                  <span className="flex items-center space-x-2">
                    <Activity className="w-4 h-4 text-red-400" />
                    <span>Spatial Analytics</span>
                  </span>
                  <ChevronRight className="w-4 h-4 text-slate-500" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};
