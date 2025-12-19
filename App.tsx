
import React, { useState, useEffect } from 'react';
import { AuditFormData, AuditResult, LoadingState } from './types';
import { AuditForm } from './components/AuditForm';
import { AuditReport } from './components/AuditReport';
import { PromoAnimation } from './components/PromoAnimation';
import { ExplainerVideoAnimation } from './components/ExplainerVideoAnimation';
import { PricingTiers } from './components/PricingTiers';
import { generateAudit } from './services/geminiService';
import { saveLeadToFirestore, initializeFirebase } from './services/firebaseService';
import { ShoppingBag } from 'lucide-react';

const App: React.FC = () => {
  const [loadingState, setLoadingState] = useState<LoadingState>(LoadingState.IDLE);
  const [auditResult, setAuditResult] = useState<AuditResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    // Attempt to initialize Firebase on mount
    initializeFirebase();
  }, []);

  const handleAuditRequest = async (data: AuditFormData) => {
    setLoadingState(LoadingState.LOADING);
    setError(null);
    setAuditResult(null);

    try {
      // 1. Save lead to Firestore (Fire and forget, don't block UI)
      saveLeadToFirestore(data.email).catch(err => console.error("Lead save failed", err));

      // 2. Generate the audit
      const result = await generateAudit(data.listingContent);
      
      setAuditResult(result);
      setLoadingState(LoadingState.SUCCESS);
    } catch (err: any) {
      console.error(err);
      setError(err.message || "An unexpected error occurred.");
      setLoadingState(LoadingState.ERROR);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-200">
      {/* Navbar */}
      <nav className="border-b border-slate-800 bg-slate-950/80 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center">
              <div className="flex-shrink-0 bg-blue-600 p-2 rounded-lg">
                <ShoppingBag className="h-6 w-6 text-white" />
              </div>
              <span className="ml-3 text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-slate-400">
                SoSo Easy eBay Audit Expert
              </span>
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        
        {loadingState === LoadingState.ERROR && (
          <div className="mb-8 p-4 bg-red-900/30 border border-red-800 rounded-lg text-red-200 text-center animate-pulse">
            {error}
          </div>
        )}

        {/* View Switcher */}
        {auditResult ? (
          <AuditReport result={auditResult} />
        ) : (
          <div className="flex flex-col items-center">
             <div className="text-center mb-6 max-w-3xl">
               <h1 className="text-4xl md:text-6xl font-extrabold text-white tracking-tight mb-6">
                 Skyrocket Your <span className="text-blue-500 relative whitespace-nowrap">
                   eBay Sales
                   <svg className="absolute w-full h-3 -bottom-1 left-0 text-blue-500/30" viewBox="0 0 100 10" preserveAspectRatio="none">
                     <path d="M0 5 Q 50 10 100 5" stroke="currentColor" strokeWidth="3" fill="none" />
                   </svg>
                 </span>
               </h1>
               <p className="text-lg md:text-xl text-slate-400 max-w-2xl mx-auto leading-relaxed">
                 Stop guessing. Get an instant, 40-point expert inspection of your listing using advanced AI trained on millions of top-performing items.
               </p>
               <p className="text-sm text-slate-500 mt-3 font-medium">
                 *Free 3-month trial for Store Audits available via email signup
               </p>
             </div>

             {/* Promo Animation - Visual Proof of Value */}
             <PromoAnimation />

             {/* Animated Explainer Video */}
             <ExplainerVideoAnimation />

             {/* Pricing Tiers - Value Reveal */}
             <PricingTiers />

             <div id="audit-form" className="w-full">
               <AuditForm onSubmit={handleAuditRequest} loadingState={loadingState} />
             </div>
             
             {/* Social Proof / Trust Indicators */}
             <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-8 text-center opacity-40 grayscale hover:grayscale-0 transition-all duration-500">
                <div className="flex flex-col items-center group cursor-default">
                  <span className="font-bold text-2xl text-white group-hover:text-blue-400 transition-colors">45+</span>
                  <span className="text-sm">Strategic Vectors</span>
                </div>
                <div className="flex flex-col items-center group cursor-default">
                  <span className="font-bold text-2xl text-white group-hover:text-blue-400 transition-colors">24/7</span>
                  <span className="text-sm">Availability</span>
                </div>
                 <div className="flex flex-col items-center group cursor-default">
                  <span className="font-bold text-2xl text-white group-hover:text-blue-400 transition-colors">100%</span>
                  <span className="text-sm">AI Analysis</span>
                </div>
                 <div className="flex flex-col items-center group cursor-default">
                  <span className="font-bold text-2xl text-white group-hover:text-blue-400 transition-colors">Free</span>
                  <span className="text-sm">Forever</span>
                </div>
             </div>
          </div>
        )}
      </main>

      <footer className="border-t border-slate-900 mt-auto py-8 bg-slate-950">
        <div className="max-w-7xl mx-auto px-4 text-center text-slate-600 text-sm">
          <p>&copy; {new Date().getFullYear()} SoSo Easy eBay Audit Expert. Not affiliated with eBay Inc.</p>
        </div>
      </footer>
    </div>
  );
};

export default App;
