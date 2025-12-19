
import React, { useEffect, useState, useRef } from 'react';
import { FileWarning, Zap, CheckCircle, Play, Volume2, VolumeX, RefreshCw, XCircle, TrendingUp } from 'lucide-react';
import { PromoAvatar } from './PromoAvatar';

export const ExplainerVideoAnimation: React.FC = () => {
  // Animation Phase: 0=Intro/Problem, 1=Process/AI, 2=Result/Profit
  const [phase, setPhase] = useState(0);
  const [progress, setProgress] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [hasStarted, setHasStarted] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [isTalking, setIsTalking] = useState(false);
  const [, setVoicesLoaded] = useState(false); // Trigger re-render when voices load

  const animationRef = useRef<number>();
  const startTimeRef = useRef<number>(0);
  const currentUtterance = useRef<SpeechSynthesisUtterance | null>(null);
  const duration = 18000; // 18 seconds total

  // Pre-load voices
  useEffect(() => {
    const loadVoices = () => {
      const voices = window.speechSynthesis.getVoices();
      if (voices.length > 0) {
        setVoicesLoaded(true);
      }
    };
    loadVoices();
    window.speechSynthesis.onvoiceschanged = loadVoices;
    return () => { window.speechSynthesis.onvoiceschanged = null; };
  }, []);

  // Speech Synthesis Helper
  const speak = (text: string) => {
    // Cancel any ongoing speech
    window.speechSynthesis.cancel();
    
    if (isMuted || !window.speechSynthesis) {
        // Mock visual timing if muted
        setIsTalking(true);
        const estimatedDuration = (text.length * 100); 
        setTimeout(() => setIsTalking(false), estimatedDuration);
        return;
    }

    const utterance = new SpeechSynthesisUtterance(text);
    
    // CUTE MUPPET BABY SETTINGS - TUNED FOR FLOW
    // Rate 0.85 prevents the "robotic stretch" artifacts while staying slow/cute
    utterance.rate = 0.85;  
    utterance.pitch = 1.6; 
    utterance.volume = 1.0;
    
    const voices = window.speechSynthesis.getVoices();
    // Prefer Google US English as it pitch-shifts cleanly
    const preferredVoice = voices.find(v => v.name.includes("Google US English")) || 
                           voices.find(v => v.lang.startsWith("en")) || 
                           voices[0];
    if (preferredVoice) utterance.voice = preferredVoice;

    // Strict Event Listeners to sync visual with audio
    utterance.onstart = () => {
        setIsTalking(true);
    };
    
    utterance.onend = () => {
        setIsTalking(false);
    };
    
    utterance.onerror = (e) => {
        console.error("Speech Error:", e);
        setIsTalking(false);
    };

    // prevent garbage collection
    currentUtterance.current = utterance;

    window.speechSynthesis.speak(utterance);
  };

  const handleStart = () => {
    if (window.speechSynthesis.paused) window.speechSynthesis.resume();
    setIsPlaying(true);
    setHasStarted(true);
    startTimeRef.current = Date.now();
    setPhase(0);
    setProgress(0);
    speak("Oh no... Look at this sad... dusty listing. It is in-vis-ible... to buyers. Zero sales... Tragic!");
  };

  const handleReplay = () => {
    window.speechSynthesis.cancel();
    handleStart();
  };

  const toggleMute = (e: React.MouseEvent) => {
    e.stopPropagation();
    setIsMuted(!isMuted);
    if (!isMuted) window.speechSynthesis.cancel();
  };

  useEffect(() => {
    if (!isPlaying) return;

    const animate = () => {
      const now = Date.now();
      const elapsed = now - startTimeRef.current;
      const p = Math.min((elapsed / duration) * 100, 100);
      setProgress(p);

      if (elapsed < 6000) {
        if (phase !== 0) setPhase(0);
      } else if (elapsed < 12000) {
        if (phase !== 1) {
           setPhase(1);
           speak("Activating... the Quantum Core! Scanning... 45 vectors... Psychology... Pricing... BEEP BOOP!");
        }
      } else if (elapsed < 18000) {
        if (phase !== 2) {
           setPhase(2);
           speak("Boom! A Gold-Tier Asset! Sales are... ex-plod-ing! That was... So So Easy!");
        }
      } else {
        setIsPlaying(false);
        setIsTalking(false);
        window.speechSynthesis.cancel();
      }

      if (elapsed < duration) {
        animationRef.current = requestAnimationFrame(animate);
      }
    };
    animationRef.current = requestAnimationFrame(animate);
    return () => { if (animationRef.current) cancelAnimationFrame(animationRef.current); };
  }, [isPlaying, phase, isMuted]);

  useEffect(() => {
    return () => { window.speechSynthesis.cancel(); };
  }, []);

  // --- PARTICLE GENERATORS (Same as before) ---
  const DustParticles = () => (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {[...Array(20)].map((_, i) => (
        <div key={i} className="absolute bg-slate-500/20 rounded-full animate-float-random"
          style={{ width: Math.random()*4+2+'px', height: Math.random()*4+2+'px', left: Math.random()*100+'%', top: Math.random()*100+'%', animationDuration: Math.random()*10+5+'s', animationDelay: Math.random()*5+'s' }} />
      ))}
    </div>
  );
  const MatrixRain = () => (
    <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-20">
      {[...Array(15)].map((_, i) => (
        <div key={i} className="absolute text-blue-500 font-mono text-[10px] animate-scan-line"
          style={{ left: Math.random()*100+'%', animationDuration: Math.random()*2+1+'s', animationDelay: Math.random()*2+'s', writingMode: 'vertical-rl' }}>10101010101</div>
      ))}
    </div>
  );
  const ConfettiExplosion = () => (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {[...Array(30)].map((_, i) => (
        <div key={i} className="absolute animate-confetti"
          style={{ left: '50%', top: '50%', width: Math.random()*8+4+'px', height: Math.random()*8+4+'px', backgroundColor: ['#FCD34D', '#3B82F6', '#22C55E', '#EF4444'][Math.floor(Math.random()*4)], transform: `rotate(${Math.random()*360}deg)`, animationDuration: '3s', animationDelay: Math.random()*0.5+'s' }} />
      ))}
    </div>
  );

  return (
    <div className="w-full max-w-5xl mx-auto mb-20 relative px-4">
      {/* Header */}
      <div className="text-center mb-8">
        <h2 className="text-3xl md:text-4xl font-black text-white tracking-tight uppercase">
          <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-green-400">Witness The Transformation</span>
        </h2>
        <div className="flex items-center justify-center gap-2 mt-2">
           <span className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></span>
           <p className="text-slate-400 text-xs font-bold uppercase tracking-widest">Live Demo</p>
        </div>
      </div>

      {/* Frame */}
      <div className="relative aspect-video bg-black rounded-3xl overflow-hidden border-[6px] border-slate-800 shadow-[0_20px_60px_-15px_rgba(0,0,0,0.8)] group ring-1 ring-white/10">
        
        {/* Play Overlay */}
        {!isPlaying && (
          <div className="absolute inset-0 z-50 bg-black/70 backdrop-blur-sm flex flex-col items-center justify-center text-center p-4">
             <div className="relative">
                <div className="absolute -inset-4 bg-gradient-to-r from-blue-600 to-green-500 rounded-full blur-xl opacity-50 animate-pulse"></div>
                <button onClick={hasStarted ? handleReplay : handleStart} className="relative bg-white text-black rounded-full p-6 md:p-8 shadow-2xl transform hover:scale-110 transition-transform duration-300 group/play">
                    {hasStarted ? <RefreshCw className="w-12 h-12 md:w-16 md:h-16 group-hover/play:rotate-180 transition-transform duration-700" /> : <Play className="w-12 h-12 md:w-16 md:h-16 ml-2" />}
                </button>
             </div>
             <p className="text-white font-black mt-6 md:mt-8 text-lg md:text-2xl tracking-widest uppercase">{hasStarted ? "Replay Video" : "Start Experience"}</p>
          </div>
        )}

        {/* Mute Toggle */}
        <div className="absolute top-4 right-4 md:top-6 md:right-6 z-40">
           <button onClick={toggleMute} className="bg-black/50 backdrop-blur-md p-2 md:p-3 rounded-full text-white hover:bg-white/20 transition-all border border-white/10">
             {isMuted ? <VolumeX className="w-5 h-5 md:w-6 md:h-6" /> : <Volume2 className="w-5 h-5 md:w-6 md:h-6" />}
           </button>
        </div>

        {/* Progress */}
        <div className="absolute bottom-0 left-0 right-0 h-2 bg-slate-900 z-50">
          <div className="h-full bg-gradient-to-r from-green-400 via-blue-500 to-purple-500 shadow-[0_0_10px_rgba(59,130,246,0.5)] transition-all duration-100 ease-linear" style={{ width: `${progress}%` }}></div>
        </div>

        {/* --- FRANK'S STAGE --- */}
        <div className={`absolute bottom-0 left-4 md:left-8 z-30 transition-transform duration-700 ease-out origin-bottom-left transform scale-75 md:scale-100 ${isPlaying ? 'translate-y-0' : 'translate-y-full'}`}>
           <div className="relative">
              <div className="absolute -bottom-10 left-1/2 -translate-x-1/2 w-32 md:w-48 h-12 bg-black/50 blur-xl rounded-full"></div>
              <div className="w-32 h-32 md:w-48 md:h-48 filter drop-shadow-2xl relative z-10">
                  <PromoAvatar phase={phase} isTalking={isTalking} />
              </div>
           </div>
        </div>

        {/* --- SCENE CONTAINER --- */}
        <div className="absolute inset-0 flex items-center justify-center">
            {/* SCENE 1 */}
            <div className={`absolute inset-0 flex items-center justify-center bg-slate-950 transition-all duration-1000 ${phase === 0 ? 'opacity-100 scale-100' : 'opacity-0 scale-90'}`}>
              <DustParticles />
              <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/80"></div>
              <div className="relative transform md:ml-24 scale-75 md:scale-100 -rotate-3 hover:rotate-0 transition-transform duration-700">
                  <div className="absolute -inset-4 bg-red-500/10 rounded-full blur-2xl animate-pulse"></div>
                  <div className="w-56 md:w-64 bg-slate-200 h-72 md:h-80 rounded-sm shadow-2xl relative overflow-hidden opacity-80 filter grayscale contrast-125 border border-slate-300">
                    <div className="absolute top-0 right-0 w-12 h-12 bg-slate-300 shadow-sm transform -rotate-45 translate-x-6 -translate-y-6"></div>
                    <div className="p-4 md:p-6 space-y-3 md:space-y-4">
                        <div className="w-12 h-12 md:w-16 md:h-16 bg-slate-300 rounded-full mb-4 animate-pulse"></div>
                        <div className="h-3 md:h-4 bg-slate-400 w-3/4 rounded animate-pulse"></div>
                        <div className="h-2 md:h-3 bg-slate-300 w-full rounded"></div>
                        <div className="h-2 md:h-3 bg-slate-300 w-5/6 rounded"></div>
                        <div className="h-2 md:h-3 bg-slate-300 w-full rounded"></div>
                    </div>
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 border-4 border-red-600 text-red-600 font-black text-3xl md:text-4xl p-2 transform -rotate-12 opacity-50 animate-ping-slow whitespace-nowrap">INVISIBLE</div>
                  </div>
                  <XCircle className="absolute -top-6 -left-6 w-10 h-10 md:w-12 md:h-12 text-red-500 fill-red-900/20 animate-bounce" />
                  <FileWarning className="absolute -bottom-6 -right-6 w-10 h-10 md:w-12 md:h-12 text-orange-500 fill-orange-900/20 animate-bounce" style={{ animationDelay: '0.5s' }} />
              </div>
            </div>

            {/* SCENE 2 */}
            <div className={`absolute inset-0 bg-slate-950 flex items-center justify-center transition-all duration-500 ${phase === 1 ? 'opacity-100 scale-100' : 'opacity-0 scale-110'}`}>
              <div className="absolute inset-0 bg-[linear-gradient(rgba(0,255,255,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(0,255,255,0.05)_1px,transparent_1px)] bg-[size:30px_30px] md:bg-[size:50px_50px] [mask-image:radial-gradient(ellipse_at_center,black_60%,transparent_100%)]"></div>
              <MatrixRain />
              <div className="relative transform md:ml-24 scale-75 md:scale-100">
                  <div className="absolute inset-0 border-2 border-dashed border-blue-500/30 rounded-full w-60 h-60 md:w-80 md:h-80 -translate-x-1/2 -translate-y-1/2 animate-spin-slow" style={{ animationDuration: '10s' }}></div>
                  <div className="absolute inset-0 border-2 border-blue-400/50 rounded-full w-40 h-40 md:w-60 md:h-60 -translate-x-1/2 -translate-y-1/2 animate-spin-slow reverse" style={{ animationDirection: 'reverse', animationDuration: '5s' }}></div>
                  <div className="w-24 h-24 md:w-32 md:h-32 bg-blue-600 rounded-full flex items-center justify-center relative shadow-[0_0_100px_rgba(37,99,235,0.8)] z-10 animate-pulse">
                      <Zap className="w-12 h-12 md:w-16 md:h-16 text-white fill-white animate-wiggle" />
                  </div>
              </div>
            </div>

            {/* SCENE 3 */}
            <div className={`absolute inset-0 flex items-center justify-center bg-slate-900 overflow-hidden transition-all duration-1000 ${phase === 2 ? 'opacity-100' : 'opacity-0'}`}>
              <div className="absolute inset-0 bg-gradient-to-t from-yellow-600/20 to-transparent"></div>
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(251,191,36,0.3)_0%,transparent_70%)] animate-pulse"></div>
              {phase === 2 && <ConfettiExplosion />}
              <div className="relative z-10 transform md:ml-24 scale-75 md:scale-110">
                  <div className="relative bg-gradient-to-br from-slate-800 to-slate-900 p-6 md:p-8 rounded-2xl border border-yellow-500/50 shadow-[0_0_60px_rgba(234,179,8,0.3)]">
                    <div className="absolute -top-4 -right-4 md:-top-6 md:-right-6">
                        <div className="relative">
                          <div className="absolute inset-0 bg-yellow-400 rounded-full blur animate-pulse"></div>
                          <div className="bg-gradient-to-br from-yellow-300 to-yellow-600 text-slate-900 p-2 md:p-3 rounded-full shadow-xl border-2 border-white">
                              <CheckCircle className="w-8 h-8 md:w-10 md:h-10" />
                          </div>
                        </div>
                    </div>
                    <div className="flex items-end justify-between w-56 md:w-64 h-24 md:h-32 gap-2 mt-4">
                        <div className="w-1/4 bg-slate-700/50 rounded-t h-[20%] relative group"></div>
                        <div className="w-1/4 bg-yellow-600/50 rounded-t h-[40%] animate-grow"></div>
                        <div className="w-1/4 bg-yellow-500/80 rounded-t h-[70%] animate-grow" style={{ animationDelay: '0.2s' }}></div>
                        <div className="w-1/4 bg-gradient-to-t from-yellow-600 to-yellow-300 rounded-t h-[100%] animate-grow shadow-[0_0_20px_rgba(234,179,8,0.5)] relative" style={{ animationDelay: '0.4s' }}>
                          <div className="absolute top-2 left-1/2 -translate-x-1/2"><TrendingUp className="w-4 h-4 md:w-6 md:h-6 text-slate-900" /></div>
                        </div>
                    </div>
                    <div className="mt-4 flex justify-between items-center border-t border-slate-700 pt-4">
                        <div className="text-slate-400 text-[10px] md:text-xs font-mono">SALES VELOCITY</div>
                        <div className="text-green-400 font-black text-lg md:text-xl">+425%</div>
                    </div>
                  </div>
              </div>
            </div>
        </div>

      </div>
    </div>
  );
};
