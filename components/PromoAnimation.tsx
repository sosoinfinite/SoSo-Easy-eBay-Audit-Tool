import React, { useEffect, useState } from 'react';
import { Zap, TrendingUp, CheckCircle2 } from 'lucide-react';
import { PromoAvatar } from './PromoAvatar';

export const PromoAnimation: React.FC = () => {
  // 0: Input (Bad), 1: Scanning, 2: Success (Good), 3: Resetting
  const [phase, setPhase] = useState(0);

  useEffect(() => {
    let isMounted = true;
    const cycle = async () => {
      while (isMounted) {
        if (!isMounted) break;
        setPhase(0);
        await new Promise(r => setTimeout(r, 2500));

        if (!isMounted) break;
        setPhase(1);
        await new Promise(r => setTimeout(r, 2000));

        if (!isMounted) break;
        setPhase(2);
        await new Promise(r => setTimeout(r, 6000));

        if (!isMounted) break;
        setPhase(3);
        await new Promise(r => setTimeout(r, 500));
      }
    };
    cycle();
    return () => { isMounted = false; };
  }, []);

  return (
    <div className="flex flex-col md:flex-row items-center justify-center gap-4 md:gap-12 max-w-5xl mx-auto my-12 px-4 select-none">
      
      {/* Animated Avatar Character - Left Side on Desktop */}
      <div className="flex-shrink-0 z-10 order-1">
         <PromoAvatar phase={phase === 3 ? 0 : phase} />
      </div>

      {/* Interface - Chat Style */}
      <div className="relative w-full max-w-lg order-2 perspective-1000">
        <div className="relative w-full bg-slate-900/80 backdrop-blur-xl border border-slate-700 rounded-3xl shadow-2xl overflow-hidden p-6 min-h-[280px] flex flex-col justify-end">
          
          {/* Chat Header */}
          <div className="absolute top-0 left-0 right-0 h-14 bg-slate-800/80 border-b border-slate-700 flex items-center px-6 justify-between z-20">
             <div className="flex items-center space-x-3">
               <div className="w-8 h-8 rounded-full bg-blue-600 flex items-center justify-center">
                 <Zap className="w-4 h-4 text-white" />
               </div>
               <div>
                 <div className="text-sm font-bold text-white">Expert Auditor</div>
                 <div className="text-xs text-green-400 flex items-center">
                   <span className="w-1.5 h-1.5 bg-green-400 rounded-full mr-1.5 animate-pulse"></span>
                   Online
                 </div>
               </div>
             </div>
          </div>

          {/* Messages Container */}
          <div className="space-y-6 pt-16 pb-2">
            
            {/* User Message (Right) - The Bad Listing */}
            <div className={`flex justify-end transition-all duration-500 transform ${phase >= 0 ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
              <div className="relative max-w-[85%]">
                 <div className="bg-slate-700 text-slate-200 p-4 rounded-2xl rounded-tr-sm shadow-md border border-slate-600">
                    <p className="font-mono text-sm">"camera canon old lens included works"</p>
                 </div>
                 <div className="text-[10px] text-slate-500 text-right mt-1 mr-1">10:42 AM</div>

                 {/* Blocky Arrow Annotation - WEAK */}
                 <div className={`absolute -left-32 top-1/2 -translate-y-1/2 transition-opacity duration-500 ${phase === 0 ? 'opacity-100' : 'opacity-0'}`}>
                    <div className="flex items-center">
                       <div className="bg-red-500/10 text-red-400 px-3 py-1 rounded font-bold text-xs border border-red-500/20 whitespace-nowrap">
                         WEAK TITLE
                       </div>
                       <svg className="w-12 h-8 text-red-500/50 fill-current ml-2" viewBox="0 0 50 20">
                          <path d="M0,8 L35,8 L35,0 L50,10 L35,20 L35,12 L0,12 Z" />
                       </svg>
                    </div>
                 </div>
              </div>
            </div>

            {/* Typing Indicator (Left) */}
            {phase === 1 && (
               <div className="flex justify-start animate-in fade-in slide-in-from-bottom-2">
                 <div className="bg-slate-800 p-4 rounded-2xl rounded-tl-sm shadow-md border border-slate-700 w-16 flex items-center justify-center space-x-1">
                    <div className="w-2 h-2 bg-slate-500 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
                    <div className="w-2 h-2 bg-slate-500 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
                    <div className="w-2 h-2 bg-slate-500 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
                 </div>
               </div>
            )}

            {/* Bot Message (Left) - The Optimized Result */}
            {phase >= 2 && (
               <div className="flex justify-start relative animate-in fade-in slide-in-from-bottom-4 duration-500">
                 <div className="relative max-w-[90%]">
                    <div className="bg-gradient-to-br from-blue-600 to-indigo-600 text-white p-4 rounded-2xl rounded-tl-sm shadow-lg shadow-blue-900/20">
                       <p className="font-medium text-sm leading-snug">
                         Canon AE-1 35mm Film Camera w/ 50mm f/1.8 Lens - Tested & Working
                       </p>
                       <div className="mt-3 flex gap-2">
                          <span className="bg-white/20 px-2 py-0.5 rounded text-[10px] font-bold flex items-center">
                             <CheckCircle2 className="w-3 h-3 mr-1" /> A+ Grade
                          </span>
                          <span className="bg-white/20 px-2 py-0.5 rounded text-[10px] font-bold flex items-center">
                             <TrendingUp className="w-3 h-3 mr-1" /> +25% Sales
                          </span>
                       </div>
                    </div>
                    <div className="text-[10px] text-slate-500 mt-1 ml-1">10:42 AM</div>

                    {/* Blocky Arrow Annotation - OPTIMIZED */}
                    <div className="absolute -right-36 top-1/2 -translate-y-1/2">
                        <div className="flex items-center">
                           <svg className="w-12 h-8 text-green-500 fill-current mr-2 transform rotate-180" viewBox="0 0 50 20">
                              <path d="M0,8 L35,8 L35,0 L50,10 L35,20 L35,12 L0,12 Z" />
                           </svg>
                           <div className="bg-green-500 text-slate-950 px-3 py-1.5 rounded font-black text-xs uppercase shadow-[0_0_15px_rgba(34,197,94,0.6)] whitespace-nowrap animate-pulse">
                             Optimized!
                           </div>
                        </div>
                     </div>
                 </div>
               </div>
            )}
            
          </div>
        </div>
        
        {/* Glow effect behind the phone/chat */}
        <div className={`absolute -inset-4 bg-blue-500/20 rounded-[2rem] blur-2xl -z-10 transition-opacity duration-1000 ${phase === 1 ? 'opacity-50' : 'opacity-20'}`}></div>

      </div>
    </div>
  );
};