import React, { useState, useEffect } from 'react';
import { FileText, Store, BarChart3, Zap, MousePointer2 } from 'lucide-react';

export const HowItWorksAnimation: React.FC = () => {
  const [step, setStep] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setStep((prev) => (prev + 1) % 4);
    }, 6000); // Slowed down to 6 seconds per slide
    return () => clearInterval(interval);
  }, []);

  const steps = [
    {
      id: 0,
      title: "1. PASTE DETAILS",
      subtitle: "Title, Description & Email",
      color: "bg-blue-600",
      icon: <FileText className="w-12 h-12 text-white" />,
    },
    {
      id: 1,
      title: "2. OR STORE URL",
      subtitle: "Analyze Whole Shop",
      color: "bg-indigo-600",
      icon: <Store className="w-12 h-12 text-white" />,
    },
    {
      id: 2,
      title: "3. ADD DATA",
      subtitle: "6 Simple Seller Hub Stats",
      color: "bg-purple-600",
      icon: <BarChart3 className="w-12 h-12 text-white" />,
    },
    {
      id: 3,
      title: "4. GENERATE!",
      subtitle: "Get Instant AI Report",
      color: "bg-emerald-500",
      icon: <Zap className="w-12 h-12 text-white" />,
    },
  ];

  return (
    <div className="w-full max-w-2xl mx-auto mb-12">
      
      {/* New Header Text */}
      <h2 className="text-center text-xl md:text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 via-white to-yellow-200 mb-6 drop-shadow-sm animate-pulse">
        You Are Only 3-4 Easy Steps Away From Your Full Expert Audit
      </h2>

      <div className="bg-slate-900 border border-slate-800 rounded-3xl overflow-hidden shadow-2xl relative h-64 flex flex-col md:flex-row">
        
        {/* Progress Sidebar (Desktop) / Topbar (Mobile) */}
        <div className="bg-slate-950 p-4 md:w-1/3 flex md:flex-col justify-between items-center md:items-start border-b md:border-b-0 md:border-r border-slate-800 z-10">
           <div className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-2 hidden md:block">Process</div>
           <div className="flex md:flex-col gap-3 w-full justify-center md:justify-start">
             {steps.map((s, idx) => (
               <div 
                 key={idx} 
                 onClick={() => setStep(idx)}
                 className={`cursor-pointer transition-all duration-300 flex items-center ${step === idx ? 'opacity-100 scale-105' : 'opacity-40 hover:opacity-70'}`}
               >
                 <div className={`w-3 h-3 rounded-full mr-2 ${s.color}`}></div>
                 <span className={`text-xs font-bold hidden md:block ${step === idx ? 'text-white' : 'text-slate-500'}`}>STEP {idx + 1}</span>
               </div>
             ))}
           </div>
        </div>

        {/* Animation Stage */}
        <div className="relative flex-1 bg-slate-900 overflow-hidden">
          {steps.map((s, idx) => (
            <div 
              key={idx}
              className={`absolute inset-0 flex flex-col items-center justify-center p-6 transition-all duration-700 transform ${
                step === idx 
                  ? 'opacity-100 translate-x-0' 
                  : step < idx 
                    ? 'opacity-0 translate-x-full' 
                    : 'opacity-0 -translate-x-full'
              }`}
            >
              {/* Dollar Sign Confetti Effect - Only renders on active slide */}
              {step === idx && (
                <div className="absolute inset-0 pointer-events-none overflow-hidden">
                  {[...Array(12)].map((_, i) => (
                    <div 
                      key={i}
                      className="absolute text-green-400/20 font-black animate-confetti select-none"
                      style={{
                        left: `${Math.random() * 90}%`,
                        top: '-20px',
                        fontSize: `${Math.random() * 20 + 14}px`,
                        animationDelay: `${Math.random() * 2}s`,
                        animationDuration: `${Math.random() * 2 + 2}s`
                      }}
                    >
                      $
                    </div>
                  ))}
                </div>
              )}

              {/* Central Visual Graphic */}
              <div className="mb-6 relative z-10">
                 {/* Background Blob */}
                 <div className={`absolute inset-0 rounded-full blur-xl opacity-20 ${s.color}`}></div>
                 
                 {/* Main Icon Sprite */}
                 <div className={`relative z-10 w-24 h-24 rounded-2xl ${s.color} shadow-lg flex items-center justify-center transform transition-transform duration-500 ${step === idx ? 'scale-100 rotate-0' : 'scale-50 rotate-12'}`}>
                    {s.icon}
                    
                    {/* Specific Animations for Each Step */}
                    
                    {/* Step 0: Typing lines */}
                    {idx === 0 && (
                      <div className="absolute -right-4 top-4 bg-slate-800 p-2 rounded shadow-lg animate-pulse">
                        <div className="w-8 h-1 bg-slate-400 rounded mb-1"></div>
                        <div className="w-6 h-1 bg-slate-500 rounded"></div>
                      </div>
                    )}

                    {/* Step 1: URL Bar */}
                    {idx === 1 && (
                      <div className="absolute -bottom-3 -left-3 bg-slate-800 px-3 py-1 rounded-full shadow-lg border border-slate-700 flex items-center space-x-1 animate-float">
                        <div className="w-2 h-2 rounded-full bg-green-500"></div>
                        <div className="text-[8px] font-mono text-slate-300">www.ebay...</div>
                      </div>
                    )}

                    {/* Step 2: Checkboxes filling */}
                    {idx === 2 && (
                       <div className="absolute -right-6 -bottom-2 grid grid-cols-2 gap-1 bg-slate-800 p-1 rounded border border-slate-700">
                         {[...Array(6)].map((_, i) => (
                           <div key={i} className="w-3 h-3 bg-slate-700 rounded-sm overflow-hidden">
                              <div className="w-full h-full bg-green-400 origin-bottom animate-pop" style={{ animationDelay: `${i * 300}ms` }}></div>
                           </div>
                         ))}
                       </div>
                    )}

                    {/* Step 3: Mouse Click */}
                    {idx === 3 && (
                      <div className="absolute -bottom-4 -right-4">
                         <MousePointer2 className="w-10 h-10 text-white drop-shadow-lg animate-bounce" fill="white" />
                      </div>
                    )}
                 </div>
              </div>

              {/* Text Content */}
              <h3 className="text-3xl font-black text-white italic tracking-tighter uppercase mb-2 drop-shadow-md relative z-10">
                {s.title}
              </h3>
              <p className="text-slate-400 font-medium text-sm bg-slate-950/80 px-3 py-1 rounded-full border border-slate-800 relative z-10">
                {s.subtitle}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};