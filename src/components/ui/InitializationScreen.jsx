import React, { useState, useEffect } from 'react';
import { useCampus } from '../../context/CampusContext';
import { NSUT_CAMPUS_INFO } from '../../data/nsutCampusData';
import { CheckCircle2, Box, Cpu, MapPin, ArrowRight, ShieldCheck } from 'lucide-react';

export const InitializationScreen = () => {
  const { setAppPhase } = useCampus();
  const [step, setStep] = useState(0); // 0 = Booting, 1 = Ready to select campus

  const [worldModelChecks, setWorldModelChecks] = useState([
    { label: 'Campus geometry', done: false },
    { label: 'Buildings (MAB, Admin, Library, SAC)', done: false },
    { label: 'Roads & Gates network', done: false },
    { label: 'Facilities & Infrastructure', done: false },
    { label: 'Operational state', done: false },
  ]);

  const [aiCoreChecks, setAiCoreChecks] = useState([
    { label: 'Gemini provider', done: false },
    { label: 'Grok provider', done: false },
    { label: 'Physics simulation engine', done: false },
    { label: 'Response Judge', done: false },
  ]);

  useEffect(() => {
    // Sequential checklist activation
    const timer1 = setTimeout(() => {
      setWorldModelChecks(prev => prev.map((c, i) => i <= 2 ? { ...c, done: true } : c));
    }, 400);

    const timer2 = setTimeout(() => {
      setWorldModelChecks(prev => prev.map(c => ({ ...c, done: true })));
    }, 800);

    const timer3 = setTimeout(() => {
      setAiCoreChecks(prev => prev.map((c, i) => i <= 1 ? { ...c, done: true } : c));
    }, 1200);

    const timer4 = setTimeout(() => {
      setAiCoreChecks(prev => prev.map(c => ({ ...c, done: true })));
    }, 1600);

    const timer5 = setTimeout(() => {
      setStep(1); // Enable "SELECT YOUR CAMPUS"
    }, 2000);

    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
      clearTimeout(timer3);
      clearTimeout(timer4);
      clearTimeout(timer5);
    };
  }, []);

  return (
    <div className="fixed inset-0 z-50 bg-[#090b10]/95 backdrop-blur-2xl flex items-center justify-center p-6 text-slate-100 scanlines font-mono select-none">
      <div className="max-w-2xl w-full space-y-6">
        
        {/* WORLD-X LOGO HEADER */}
        <div className="text-center space-y-2">
          <div className="inline-flex p-3 rounded-2xl bg-red-950/60 border border-red-500/40 text-red-400 shadow-hud-red">
            <Box className="w-8 h-8 animate-pulse" />
          </div>
          <h1 className="text-3xl font-extrabold tracking-widest text-white">WORLD-X</h1>
          <p className="text-xs text-slate-400 tracking-widest uppercase">SPATIAL DIGITAL TWIN OS INITIALIZING...</p>
        </div>

        {/* LOADING CHECKLIST CONTAINER */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          
          {/* WORLD MODEL */}
          <div className="p-5 rounded-xl bg-slate-900/80 border border-slate-800 space-y-3">
            <div className="flex items-center space-x-2 text-red-400 text-xs font-bold uppercase tracking-wider pb-2 border-b border-slate-800">
              <Box className="w-4 h-4" />
              <span>WORLD MODEL</span>
            </div>
            <div className="space-y-2">
              {worldModelChecks.map((item, idx) => (
                <div key={idx} className="flex items-center justify-between text-xs">
                  <span className={item.done ? 'text-slate-200' : 'text-slate-500'}>{item.label}</span>
                  {item.done ? (
                    <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  ) : (
                    <span className="w-3 h-3 rounded-full border border-slate-600 animate-spin" />
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* AI OPERATIONS CORE */}
          <div className="p-5 rounded-xl bg-slate-900/80 border border-slate-800 space-y-3">
            <div className="flex items-center space-x-2 text-cyan-400 text-xs font-bold uppercase tracking-wider pb-2 border-b border-slate-800">
              <Cpu className="w-4 h-4" />
              <span>AI OPERATIONS CORE</span>
            </div>
            <div className="space-y-2">
              {aiCoreChecks.map((item, idx) => (
                <div key={idx} className="flex items-center justify-between text-xs">
                  <span className={item.done ? 'text-slate-200' : 'text-slate-500'}>{item.label}</span>
                  {item.done ? (
                    <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  ) : (
                    <span className="w-3 h-3 rounded-full border border-slate-600 animate-spin" />
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* SELECT YOUR CAMPUS CARD */}
        {step >= 1 && (
          <div className="p-6 rounded-2xl bg-gradient-to-br from-slate-900 via-slate-950 to-red-950/40 border border-red-500/40 shadow-hud-red space-y-5 animate-fade-in">
            <div className="flex items-center justify-between">
              <div className="text-xs text-red-400 tracking-widest font-bold uppercase">SELECT YOUR CAMPUS</div>
              <div className="px-2.5 py-0.5 rounded text-[10px] bg-red-950 text-red-300 border border-red-500/30">
                VERIFIED OFFICIAL IDENTITY
              </div>
            </div>

            <div className="space-y-2">
              <h2 className="text-2xl font-bold text-white font-sans">{NSUT_CAMPUS_INFO.name} ({NSUT_CAMPUS_INFO.shortName})</h2>
              <div className="flex items-start space-x-2 text-xs text-slate-300">
                <MapPin className="w-4 h-4 text-red-400 shrink-0 mt-0.5" />
                <span>{NSUT_CAMPUS_INFO.location}</span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 text-xs bg-slate-900/90 p-3.5 rounded-lg border border-slate-800">
              <div>
                <span className="text-slate-400 block text-[10px]">CAMPUS AREA:</span>
                <span className="text-white font-bold text-sm">{NSUT_CAMPUS_INFO.areaAcres} Acres</span>
              </div>
              <div>
                <span className="text-slate-400 block text-[10px]">GEOMETRY SPEC:</span>
                <span className="text-amber-400 font-semibold text-[11px]">{NSUT_CAMPUS_INFO.geometryDisclaimer}</span>
              </div>
            </div>

            <button
              onClick={() => setAppPhase('workspace')}
              className="w-full py-4 rounded-xl bg-gradient-to-r from-red-600 to-red-800 hover:from-red-500 hover:to-red-700 text-white font-bold font-mono tracking-widest shadow-hud-red transition-all transform hover:scale-[1.02] flex items-center justify-center space-x-3 text-base border border-red-400/40"
            >
              <span>ENTER CAMPUS</span>
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
