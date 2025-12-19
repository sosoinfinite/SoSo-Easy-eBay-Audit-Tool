
import React, { useState } from 'react';
import { AuditFormData, LoadingState } from '../types';
import { Search, List, Mail, Zap, Store, Lock, Crown, X, FileText, ArrowDown } from 'lucide-react';

interface AuditFormProps {
  onSubmit: (data: AuditFormData) => void;
  loadingState: LoadingState;
}

export const AuditForm: React.FC<AuditFormProps> = ({ onSubmit, loadingState }) => {
  const [activeTab, setActiveTab] = useState<'single' | 'store'>('single');
  const [showPaywall, setShowPaywall] = useState(false);
  const [storeUrl, setStoreUrl] = useState('');
  
  const [formData, setFormData] = useState<AuditFormData>({
    listingContent: '',
    email: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
  };

  const handleStoreSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setShowPaywall(true);
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const isLoading = loadingState === LoadingState.LOADING;

  return (
    <div className="relative w-full max-w-3xl mx-auto my-16 transform transition-all duration-500">
      
      {/* Attention Grabbing Glow Layer */}
      <div className="absolute -inset-1 bg-gradient-to-r from-blue-600 via-indigo-500 to-purple-600 rounded-3xl blur-lg opacity-75 animate-pulse"></div>
      
      {/* "Start Here" Floating Badge */}
      <div className="absolute -top-6 left-1/2 transform -translate-x-1/2 z-30 w-full flex justify-center">
         <div className="bg-yellow-400 text-slate-900 font-black px-8 py-3 rounded-full shadow-[0_0_25px_rgba(250,204,21,0.6)] animate-bounce flex items-center gap-2 border-4 border-slate-900 text-lg tracking-wide uppercase">
            <Zap className="w-5 h-5 fill-current" />
            Use Free Tool Here
            <ArrowDown className="w-5 h-5" />
         </div>
      </div>

      <div className="relative bg-slate-900 rounded-2xl border-2 border-slate-700 shadow-2xl overflow-hidden">
      
      {/* Paywall Overlay */}
      {showPaywall && (
        <div className="absolute inset-0 z-50 bg-slate-950/90 backdrop-blur-sm flex items-center justify-center p-6 animate-in fade-in duration-300">
           <div className="bg-slate-900 border border-yellow-500/30 rounded-2xl p-8 max-w-sm w-full text-center shadow-2xl relative">
             <button 
               onClick={() => setShowPaywall(false)}
               type="button"
               className="absolute top-4 right-4 text-slate-500 hover:text-white transition-colors"
             >
               <X className="w-5 h-5" />
             </button>
             
             <div className="w-16 h-16 bg-yellow-500/10 rounded-full flex items-center justify-center mx-auto mb-6 border border-yellow-500/20">
               <Crown className="w-8 h-8 text-yellow-400" />
             </div>
             
             <h3 className="text-2xl font-bold text-white mb-2">Tier 1 Access Required</h3>
             <p className="text-slate-400 mb-6 text-sm">
               Whole store audits require a Tier 1 subscription. Unlock deep insights for your entire inventory today.
             </p>
             
             <div className="bg-slate-950 rounded-lg p-4 mb-6 border border-slate-800">
               <p className="text-yellow-400 text-sm font-semibold">
                 Start your generous 3-month free trial!
               </p>
               <p className="text-slate-500 text-xs mt-1">
                 Then just $12.99/mo. Cancel anytime.
               </p>
             </div>
             
             <button className="w-full py-3 px-4 bg-gradient-to-r from-yellow-600 to-yellow-500 hover:from-yellow-500 hover:to-yellow-400 text-white font-bold rounded-lg transition-all shadow-lg shadow-yellow-900/20 transform hover:scale-105">
               Upgrade to Tier 1
             </button>
           </div>
        </div>
      )}

      {/* Header Section */}
      <div className="p-6 md:p-8 pb-0 text-center pt-10">
         <h2 className="text-3xl font-bold text-white mb-2 flex items-center justify-center gap-2">
            AI Listing Auditor
         </h2>
         <p className="text-slate-400 mb-6 text-lg">
           Paste your listing below to get an instant 40-point expert analysis.
         </p>

         {/* Tabs */}
         <div className="flex p-1 bg-slate-950 rounded-xl border border-slate-800 mb-2">
           <button
             onClick={() => setActiveTab('single')}
             type="button"
             className={`flex-1 py-3 text-sm font-bold rounded-lg transition-all ${
               activeTab === 'single' 
                 ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-lg' 
                 : 'text-slate-500 hover:text-slate-300'
             }`}
           >
             Single Item (Free)
           </button>
           <button
             onClick={() => setActiveTab('store')}
             type="button"
             className={`flex-1 py-3 text-sm font-bold rounded-lg transition-all flex items-center justify-center gap-2 ${
               activeTab === 'store' 
                 ? 'bg-slate-800 text-yellow-400 shadow-sm' 
                 : 'text-slate-500 hover:text-slate-300'
             }`}
           >
             <Store className="w-4 h-4" />
             Whole Store (Premium)
           </button>
         </div>
      </div>

      <div className="p-6 md:p-8">
        {activeTab === 'single' ? (
          <form onSubmit={handleSubmit} className="space-y-6">
            
            <div>
              <label htmlFor="listingContent" className="block text-sm font-bold text-slate-300 mb-2">
                Step 1: Paste Title & Description
              </label>
              <div className="relative group">
                <div className="absolute top-3 left-3 pointer-events-none">
                  <FileText className="h-5 w-5 text-slate-500 group-focus-within:text-blue-400 transition-colors" />
                </div>
                <textarea
                  id="listingContent"
                  name="listingContent"
                  required
                  rows={8}
                  className="block w-full pl-10 pr-3 py-3 bg-slate-950 border border-slate-700 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 placeholder-slate-600 text-white transition-all resize-none shadow-inner"
                  placeholder="Paste your Listing Title followed by your Full Description here... (Drafts and bullet points are fine!)"
                  value={formData.listingContent}
                  onChange={handleChange}
                  disabled={isLoading}
                />
              </div>
            </div>

            <div>
              <label htmlFor="email" className="block text-sm font-bold text-slate-300 mb-2">
                Step 2: Your Email (For Results)
              </label>
              <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Mail className="h-5 w-5 text-slate-500 group-focus-within:text-blue-400 transition-colors" />
                </div>
                <input
                  type="email"
                  id="email"
                  name="email"
                  required
                  className="block w-full pl-10 pr-3 py-3 bg-slate-950 border border-slate-700 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 placeholder-slate-600 text-white transition-all shadow-inner"
                  placeholder="you@example.com"
                  value={formData.email}
                  onChange={handleChange}
                  disabled={isLoading}
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className={`w-full flex items-center justify-center py-5 px-6 border border-transparent rounded-xl text-xl font-black uppercase tracking-wide text-white bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 focus:outline-none focus:ring-4 focus:ring-blue-500/50 transition-all transform hover:scale-[1.02] active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none shadow-xl shadow-indigo-900/40 ${isLoading ? 'animate-pulse' : ''}`}
            >
              {isLoading ? (
                <>
                   <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Synthesizing 40+ Strategic Vectors...
                </>
              ) : (
                <>
                  <Zap className="w-5 h-5 mr-2 fill-current" />
                  Run Expert Audit
                </>
              )}
            </button>
            <p className="text-center text-xs text-slate-500">
              100% Free • No Credit Card Required • Instant Results
            </p>
          </form>
        ) : (
          <form onSubmit={handleStoreSubmit} className="space-y-6">
             {/* Store Form */}
             <div>
              <label htmlFor="storeUrl" className="block text-sm font-medium text-slate-300 mb-2">
                eBay Store URL
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Store className="h-5 w-5 text-slate-500" />
                </div>
                <input
                  type="url"
                  id="storeUrl"
                  name="storeUrl"
                  required
                  className="block w-full pl-10 pr-3 py-3 bg-slate-950 border border-slate-700 rounded-lg focus:ring-2 focus:ring-yellow-500 focus:border-transparent placeholder-slate-600 text-white transition-all"
                  placeholder="https://www.ebay.com/str/yourstorename"
                  value={storeUrl}
                  onChange={(e) => setStoreUrl(e.target.value)}
                />
              </div>
            </div>

            <div>
              <label htmlFor="emailStore" className="block text-sm font-medium text-slate-300 mb-2">
                Your Email Address
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Mail className="h-5 w-5 text-slate-500" />
                </div>
                <input
                  type="email"
                  id="emailStore"
                  name="email"
                  required
                  className="block w-full pl-10 pr-3 py-3 bg-slate-950 border border-slate-700 rounded-lg focus:ring-2 focus:ring-yellow-500 focus:border-transparent placeholder-slate-600 text-white transition-all"
                  placeholder="you@example.com"
                  value={formData.email}
                  onChange={handleChange}
                />
              </div>
            </div>

            <div className="bg-blue-900/20 border border-blue-500/20 rounded-lg p-4">
              <div className="flex">
                <div className="flex-shrink-0">
                  <Zap className="h-5 w-5 text-blue-400" aria-hidden="true" />
                </div>
                <div className="ml-3">
                  <h3 className="text-sm font-medium text-blue-400">Whole Store Analysis</h3>
                  <div className="mt-2 text-sm text-blue-200">
                    <p>Our AI will scan up to 1,000 active listings, identify cross-selling opportunities, and provide a bulk optimization report.</p>
                  </div>
                </div>
              </div>
            </div>

            <button
              type="submit"
              className="w-full flex items-center justify-center py-4 px-6 border border-transparent rounded-lg text-lg font-bold text-white bg-slate-800 hover:bg-slate-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-yellow-500 transition-all group relative overflow-hidden"
            >
              <span className="relative z-10 flex items-center">
                 <Lock className="w-5 h-5 mr-2 text-yellow-500" />
                 Run Store Audit
              </span>
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent -translate-x-full group-hover:animate-shimmer" />
            </button>
          </form>
        )}
      </div>
    </div>
  );
};
