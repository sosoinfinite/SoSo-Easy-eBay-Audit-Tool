
import React, { useState } from 'react';
import { Check, Crown, Zap, Rocket, Users, Gift, Repeat, Plus, Minus, Star, ShieldCheck, BarChart3, Globe, Share2, User, Lock } from 'lucide-react';

export const PricingTiers: React.FC = () => {
  const [expandedTier, setExpandedTier] = useState<number | null>(null);

  const scrollToForm = () => document.getElementById('audit-form')?.scrollIntoView({ behavior: 'smooth' });

  const toggleTier = (index: number) => {
    setExpandedTier(expandedTier === index ? null : index);
  };

  const WowFeature: React.FC<{ text: string }> = ({ text }) => (
    <div className="flex items-center text-xs text-slate-400 py-1.5 animate-in fade-in slide-in-from-top-1 duration-300">
      <Star className="w-3 h-3 text-yellow-500/50 mr-2 flex-shrink-0" />
      {text}
    </div>
  );

  return (
    <div className="w-full max-w-[1400px] mx-auto mb-20 px-4">
      <div className="text-center mb-12">
        <h2 className="text-3xl md:text-5xl font-extrabold text-white mb-6 tracking-tight">
          Unlock Your <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-orange-500">Selling Superpowers</span>
        </h2>
        <p className="text-slate-400 max-w-2xl mx-auto text-lg">
          From casual flippers to retail empires, we have the intelligence engine to scale your revenue.
        </p>
      </div>

      {/* Community Rewards / Viral Loop Section */}
      <div className="bg-gradient-to-r from-slate-900 to-slate-800 rounded-3xl p-8 md:p-12 border border-slate-700 relative overflow-hidden mb-20 shadow-2xl">
        {/* Decorative Background */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-blue-600/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
        
        <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-12">
          <div className="md:w-1/2 space-y-6">
             <div className="inline-flex items-center px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-bold uppercase tracking-wider">
               <Users className="w-3 h-3 mr-2" />
               Viral Partner Program
             </div>
             <h3 className="text-3xl font-bold text-white">
               The "Free Forever" Loop
             </h3>
             <p className="text-slate-400 text-lg">
               Why pay $12.99/mo? Unlock the full <strong>Pro Authority</strong> plan for $0 by acting as a brand partner.
             </p>
             
             <div className="space-y-4">
               <div className="flex items-start">
                 <div className="bg-slate-800 p-2 rounded-lg mr-4">
                   <Share2 className="w-6 h-6 text-pink-500" />
                 </div>
                 <div>
                   <h4 className="font-bold text-white">Share on 2 Social Platforms</h4>
                   <p className="text-sm text-slate-400">Post your audit results to YouTube, X (Twitter), Facebook, TikTok, or LinkedIn. Mandatory for verification.</p>
                 </div>
               </div>
               <div className="flex items-start">
                 <div className="bg-slate-800 p-2 rounded-lg mr-4">
                   <Gift className="w-6 h-6 text-yellow-400" />
                 </div>
                 <div>
                   <h4 className="font-bold text-white">Refer 3 Friends</h4>
                   <p className="text-sm text-slate-400">Share your unique link. When 3 friends start a trial or join Growth ($0.99)...</p>
                 </div>
               </div>
               <div className="flex items-start">
                 <div className="bg-slate-800 p-2 rounded-lg mr-4">
                   <Repeat className="w-6 h-6 text-blue-400" />
                 </div>
                 <div>
                   <h4 className="font-bold text-white">Unlock Tier 2 Forever</h4>
                   <p className="text-sm text-slate-400">You secure lifetime access to Pro Authority. No monthly fees. Ever.</p>
                 </div>
               </div>
             </div>
          </div>

          <div className="md:w-1/2 bg-slate-950/50 rounded-2xl p-6 border border-slate-700 w-full shadow-inner">
            <h4 className="text-sm font-bold text-slate-500 uppercase tracking-wider mb-4">Your Viral Status</h4>
            <div className="space-y-6">
              
              <div className="bg-slate-900 rounded-lg p-3 border border-slate-800">
                <div className="flex items-center justify-between mb-2">
                   <span className="text-slate-300 text-sm flex items-center"><Check className="w-3 h-3 text-green-500 mr-2"/> Email Registered</span>
                   <span className="text-green-500 text-xs font-bold">DONE</span>
                </div>
                <div className="flex items-center justify-between">
                   <span className="text-slate-300 text-sm flex items-center"><Share2 className="w-3 h-3 text-slate-500 mr-2"/> Social Shares (2)</span>
                   <span className="text-yellow-500 text-xs font-bold animate-pulse">PENDING</span>
                </div>
              </div>

              <div>
                 <div className="flex justify-between text-sm mb-2">
                   <span className="text-white font-medium">Referral Progress</span>
                   <span className="text-blue-400 font-bold">1 / 3 Referrals</span>
                 </div>
                 <div className="w-full bg-slate-800 rounded-full h-3 overflow-hidden">
                   <div className="bg-blue-600 h-full rounded-full w-1/3 shadow-[0_0_10px_rgba(37,99,235,0.5)]"></div>
                 </div>
              </div>
              
              <div className="p-4 bg-slate-900 rounded-lg border border-slate-800 flex items-center justify-between">
                <code className="text-slate-400 text-sm">ebay-audit.com/ref/j8x92</code>
                <button className="text-xs font-bold text-blue-400 hover:text-white transition-colors">COPY</button>
              </div>
              
              <button className="w-full py-3 rounded-lg bg-blue-600 hover:bg-blue-500 text-white font-bold transition-colors shadow-lg shadow-blue-900/20">
                Generate My Link
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Pricing Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 lg:gap-6 items-start mb-12">
        
        {/* Tier 0: Free Guest (Restored & Updated) */}
        <div className="relative group h-full">
          <div className="absolute inset-0 bg-slate-800/50 rounded-2xl transform transition-transform group-hover:scale-[1.01] duration-500"></div>
          <div className="relative bg-slate-950 border border-slate-800 rounded-2xl p-6 backdrop-blur-sm flex flex-col h-full opacity-80 hover:opacity-100 transition-opacity">
            <div className="mb-6">
              <div className="inline-block px-3 py-1 rounded-full bg-slate-900 border border-slate-800 text-slate-500 text-xs font-bold uppercase tracking-wider mb-4">
                Guest Access
              </div>
              <h3 className="text-xl font-bold text-white mb-2">Daily Free Audit</h3>
              <div className="flex items-baseline gap-1">
                <span className="text-3xl font-black text-white">$0</span>
                <span className="text-slate-500 font-medium">/ day</span>
              </div>
              <p className="text-slate-500 text-sm mt-3 border-b border-slate-800 pb-6">
                1 Free Audit every 24h. <span className="text-blue-400 block mt-1 text-xs">*Share required after Day 3.</span>
              </p>
            </div>

            <div className="space-y-4 mb-8">
              {[
                "1 Free Audit Per Day",
                "Social Share Lock (Day 4+)",
                "Basic 40-Point Score",
                "3 Actionable Critiques",
                "Mobile Preview"
              ].map((feature, i) => (
                <div key={i} className="flex items-center text-sm text-slate-400">
                  <div className="w-5 h-5 rounded-full bg-slate-900 flex items-center justify-center mr-3 flex-shrink-0">
                    {i === 1 ? <Lock className="w-3 h-3 text-slate-500" /> : <Check className="w-3 h-3 text-slate-500" />}
                  </div>
                  {feature}
                </div>
              ))}
            </div>

             {/* Hidden Bonus Features - Tier 0 */}
            <div className={`overflow-hidden transition-all duration-500 ease-in-out ${expandedTier === -1 ? 'max-h-96 opacity-100 mb-6' : 'max-h-0 opacity-0'}`}>
               <div className="bg-slate-900 rounded-xl p-4 border border-slate-800">
                 <p className="text-xs font-bold text-slate-500 uppercase mb-3 flex items-center">
                   <User className="w-3 h-3 mr-1" /> Basic Checks
                 </p>
                 <div className="space-y-2">
                    {[
                      "Spelling & Grammar Check", 
                      "Basic Image Count Check", 
                      "Category Verification"
                    ].map((f, i) => (
                      <WowFeature key={i} text={f} />
                    ))}
                 </div>
               </div>
            </div>

            <div className="mt-auto">
              <button 
                onClick={scrollToForm}
                className="w-full py-3 px-4 mb-4 rounded-lg bg-slate-800 border border-slate-700 text-slate-300 font-semibold hover:bg-slate-700 hover:text-white transition-colors"
              >
                Audit Today's Item Free
              </button>
              
              <button 
                onClick={() => toggleTier(-1)}
                className="w-full flex items-center justify-center text-xs text-slate-500 hover:text-white transition-colors"
              >
                {expandedTier === -1 ? <Minus className="w-3 h-3 mr-1" /> : <Plus className="w-3 h-3 mr-1" />}
                {expandedTier === -1 ? 'Hide Details' : 'View Basic Features'}
              </button>
            </div>
          </div>
        </div>

        {/* Tier 1: Growth Protocol */}
        <div className="relative group h-full">
          <div className="absolute inset-0 bg-slate-800 rounded-2xl transform transition-transform group-hover:scale-[1.01] duration-500"></div>
          <div className="relative bg-slate-900/90 border border-slate-800 rounded-2xl p-6 backdrop-blur-sm flex flex-col h-full">
            <div className="mb-6">
              <div className="inline-block px-3 py-1 rounded-full bg-blue-900/20 border border-blue-500/20 text-blue-400 text-xs font-bold uppercase tracking-wider mb-4">
                No Brainer
              </div>
              <h3 className="text-2xl font-bold text-white mb-2">Growth Protocol</h3>
              <div className="flex items-baseline gap-1">
                <span className="text-4xl font-black text-white">$0.99</span>
                <span className="text-slate-500 font-medium">/ month</span>
              </div>
              <p className="text-slate-400 text-sm mt-3 border-b border-slate-800 pb-6">
                The essential toolkit for serious sellers starting to scale.
              </p>
            </div>

            <div className="space-y-4 mb-8">
              {[
                "Unlimited Single Audits",
                "40-Point AI Inspection",
                "Basic Mobile Readability",
                "Keyword Scanner",
                "Basic Sales Copy Drafts"
              ].map((feature, i) => (
                <div key={i} className="flex items-center text-sm text-slate-300">
                  <div className="w-5 h-5 rounded-full bg-slate-800 flex items-center justify-center mr-3 flex-shrink-0">
                    <Check className="w-3 h-3 text-slate-400" />
                  </div>
                  {feature}
                </div>
              ))}
            </div>

            {/* Hidden Bonus Features */}
            <div className={`overflow-hidden transition-all duration-500 ease-in-out ${expandedTier === 0 ? 'max-h-96 opacity-100 mb-6' : 'max-h-0 opacity-0'}`}>
               <div className="bg-slate-950/50 rounded-xl p-4 border border-slate-800/50">
                 <p className="text-xs font-bold text-slate-500 uppercase mb-3 flex items-center">
                   <ShieldCheck className="w-3 h-3 mr-1" /> Hidden Perks
                 </p>
                 <div className="space-y-2">
                    {[
                      "Instant 'Buyer Trust' Score", 
                      "Mobile 'Wall of Text' Simulator", 
                      "Negative Keyword Scanner", 
                      "HTML-Free Formatting Converter", 
                      "Basic Category Suggestions", 
                      "Duplicate Listing Check"
                    ].map((f, i) => (
                      <WowFeature key={i} text={f} />
                    ))}
                 </div>
               </div>
            </div>

            <div className="mt-auto">
              <button 
                onClick={scrollToForm}
                className="w-full py-3 px-4 mb-4 rounded-lg border border-blue-600/30 text-blue-100 font-semibold hover:bg-blue-900/20 transition-colors"
              >
                Join for $0.99
              </button>
              
              <button 
                onClick={() => toggleTier(0)}
                className="w-full flex items-center justify-center text-xs text-slate-500 hover:text-white transition-colors"
              >
                {expandedTier === 0 ? <Minus className="w-3 h-3 mr-1" /> : <Plus className="w-3 h-3 mr-1" />}
                {expandedTier === 0 ? 'Hide Details' : 'View 6+ Bonus Features'}
              </button>
            </div>
          </div>
        </div>

        {/* Tier 2: Pro Authority (Most Popular) */}
        <div className="relative group transform xl:-translate-y-4 h-full">
          {/* Glowing Effect */}
          <div className="absolute -inset-1 bg-gradient-to-b from-yellow-500 via-orange-500 to-transparent rounded-2xl opacity-75 blur-md group-hover:opacity-100 transition-opacity duration-500"></div>
          
          <div className="relative bg-slate-900 border border-yellow-500/30 rounded-2xl p-6 flex flex-col shadow-2xl overflow-hidden h-full">
            {/* Ribbon */}
            <div className="absolute top-0 right-0 bg-gradient-to-l from-yellow-500 to-orange-500 text-slate-900 text-xs font-bold px-4 py-1 rounded-bl-lg shadow-lg flex items-center z-20">
              <Crown className="w-3 h-3 mr-1" />
              MOST POPULAR
            </div>

            <div className="mb-6 relative z-10">
              <div className="inline-block px-3 py-1 rounded-full bg-yellow-500/10 border border-yellow-500/20 text-yellow-400 text-xs font-bold uppercase tracking-wider mb-4">
                Pro Authority
              </div>
              <h3 className="text-2xl font-bold text-white mb-2">
                Store Authority
              </h3>
              <div className="flex items-baseline gap-2 flex-wrap">
                <span className="text-4xl font-black text-white">$12.99</span>
                <span className="text-slate-500 font-medium">/ month</span>
              </div>
               <p className="text-yellow-400/90 text-sm font-semibold mt-2 border-b border-slate-800 pb-6">
                Free Forever via Referral + Social Program!
              </p>
            </div>

            <div className="space-y-4 mb-8 relative z-10">
               {[
                { text: "Everything in Growth ($0.99)", highlight: false },
                { text: "Whole Store Scan (1k Items)", highlight: true },
                { text: "Advanced AI Copywriter", highlight: true },
                { text: "Competitor Price Spy", highlight: false },
                { text: "Cross-Sell Mapper", highlight: false },
                { text: "Priority Support", highlight: false },
              ].map((item, i) => (
                <div key={i} className="flex items-center text-sm">
                  <div className={`w-5 h-5 rounded-full flex items-center justify-center mr-3 flex-shrink-0 ${item.highlight ? 'bg-yellow-500' : 'bg-slate-800'}`}>
                    {item.highlight ? (
                       <Zap className="w-3 h-3 text-slate-900" />
                    ) : (
                       <Check className="w-3 h-3 text-slate-400" />
                    )}
                  </div>
                  <span className={item.highlight ? 'text-white font-semibold' : 'text-slate-300'}>
                    {item.text}
                  </span>
                </div>
              ))}
            </div>

            {/* Hidden Bonus Features */}
            <div className={`relative z-10 overflow-hidden transition-all duration-500 ease-in-out ${expandedTier === 1 ? 'max-h-[500px] opacity-100 mb-6' : 'max-h-0 opacity-0'}`}>
               <div className="bg-yellow-900/10 rounded-xl p-4 border border-yellow-500/20">
                 <p className="text-xs font-bold text-yellow-500 uppercase mb-3 flex items-center">
                   <BarChart3 className="w-3 h-3 mr-1" /> Pro Intelligence
                 </p>
                 <div className="space-y-2">
                    {[
                      "Conversion Psychology Audit (Urgency)", 
                      "A/B Title Variant Generator (3x)", 
                      "Return Fraud Vulnerability Score", 
                      "Competitor Differentiation Gap",
                      "Social Media Post Generator",
                      "Pre-Sale Question Deflector (Auto-FAQ)",
                      "Target Customer Persona Mapping",
                      "Time-COGS Profit Analysis",
                      "Seasonality Forecast",
                      "Traffic Leak Analyzer"
                    ].map((f, i) => (
                      <WowFeature key={i} text={f} />
                    ))}
                 </div>
               </div>
            </div>

            <div className="relative z-10 mt-auto">
              <button 
                onClick={scrollToForm}
                className="w-full py-4 px-4 mb-2 rounded-lg bg-gradient-to-r from-yellow-500 to-orange-600 hover:from-yellow-400 hover:to-orange-500 text-white font-bold shadow-lg shadow-orange-900/20 transition-all transform hover:scale-[1.02] flex items-center justify-center group-hover:shadow-orange-500/40"
              >
                <Rocket className="w-4 h-4 mr-2" />
                Start 3-Month Free Trial
              </button>
              <p className="text-[10px] text-center text-slate-400 mb-4">* Requires Social Share Verification</p>
              
              <button 
                onClick={() => toggleTier(1)}
                className="w-full flex items-center justify-center text-xs text-slate-500 hover:text-white transition-colors"
              >
                {expandedTier === 1 ? <Minus className="w-3 h-3 mr-1" /> : <Plus className="w-3 h-3 mr-1" />}
                {expandedTier === 1 ? 'Hide Details' : 'View 10+ Bonus Features'}
              </button>
            </div>
          </div>
        </div>

        {/* Tier 3: Empire Scale */}
        <div className="relative group h-full">
          <div className="absolute inset-0 bg-indigo-900/20 rounded-2xl transform transition-transform group-hover:scale-[1.01] duration-500"></div>
          <div className="relative bg-slate-950 border border-indigo-500/30 rounded-2xl p-6 backdrop-blur-sm flex flex-col h-full">
            <div className="mb-6">
              <div className="inline-block px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/30 text-indigo-400 text-xs font-bold uppercase tracking-wider mb-4">
                Tier 3: Enterprise
              </div>
              <h3 className="text-2xl font-bold text-white mb-2">Empire Scale</h3>
              <div className="flex items-baseline gap-1">
                <span className="text-4xl font-black text-white">$129.99</span>
                <span className="text-slate-500 font-medium">/ month</span>
              </div>
              <p className="text-indigo-200/70 text-sm mt-3 border-b border-indigo-500/20 pb-6">
                For agencies and multi-store operators requiring maximum power.
              </p>
            </div>

            <div className="space-y-4 mb-8">
              {[
                "Everything in Tier 2",
                "Multi-Store Support (Unlimited)",
                "Daily Auto-Scans",
                "White-Label PDF Reports",
                "API Access",
                "Dedicated Account Manager"
              ].map((feature, i) => (
                <div key={i} className="flex items-center text-sm text-indigo-200">
                  <div className="w-5 h-5 rounded-full bg-indigo-500/20 flex items-center justify-center mr-3 flex-shrink-0">
                    <Check className="w-3 h-3 text-indigo-400" />
                  </div>
                  {feature}
                </div>
              ))}
            </div>

            {/* Hidden Bonus Features */}
             <div className={`overflow-hidden transition-all duration-500 ease-in-out ${expandedTier === 2 ? 'max-h-96 opacity-100 mb-6' : 'max-h-0 opacity-0'}`}>
               <div className="bg-indigo-900/20 rounded-xl p-4 border border-indigo-500/20">
                 <p className="text-xs font-bold text-indigo-400 uppercase mb-3 flex items-center">
                   <Globe className="w-3 h-3 mr-1" /> Empire Tools
                 </p>
                 <div className="space-y-2">
                    {[
                      "Cross-Platform Arbitrage Scanner", 
                      "Legal Disclosure Checklist Generator", 
                      "Bulk Listing Title Expander",
                      "Payment Processor Risk Assessment",
                      "Long-Term 12-Month Growth Strategy",
                      "Sub-Account Permissions", 
                      "Dedicated IP Rotation",
                      "Competitor Stock Tracking"
                    ].map((f, i) => (
                      <WowFeature key={i} text={f} />
                    ))}
                 </div>
               </div>
            </div>

            <div className="mt-auto">
              <button 
                onClick={scrollToForm}
                className="w-full py-3 px-4 mb-4 rounded-lg border border-indigo-500/30 text-white font-semibold hover:bg-indigo-900/40 transition-colors"
              >
                Contact Sales
              </button>

              <button 
                onClick={() => toggleTier(2)}
                className="w-full flex items-center justify-center text-xs text-slate-500 hover:text-white transition-colors"
              >
                {expandedTier === 2 ? <Minus className="w-3 h-3 mr-1" /> : <Plus className="w-3 h-3 mr-1" />}
                {expandedTier === 2 ? 'Hide Details' : 'View 8+ Bonus Features'}
              </button>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};
