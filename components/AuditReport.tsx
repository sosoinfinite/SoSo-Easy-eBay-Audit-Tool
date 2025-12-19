import React from 'react';
import { AuditResult } from '../types';
import { 
  CheckCircle2, 
  AlertTriangle, 
  Copy,
  ArrowRight,
  Zap,
  Award,
  ExternalLink,
  ShieldAlert
} from 'lucide-react';

interface AuditReportProps {
  result: AuditResult;
}

export const AuditReport: React.FC<AuditReportProps> = ({ result }) => {
  const getScoreColor = (score: number) => {
    if (score >= 9) return 'text-green-500 border-green-500';
    if (score >= 7) return 'text-blue-500 border-blue-500';
    if (score >= 5) return 'text-yellow-500 border-yellow-500';
    return 'text-red-500 border-red-500';
  };

  const getScoreBg = (score: number) => {
    if (score >= 9) return 'bg-green-500/10';
    if (score >= 7) return 'bg-blue-500/10';
    if (score >= 5) return 'bg-yellow-500/10';
    return 'bg-red-500/10';
  };

  return (
    <div className="w-full max-w-4xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-8 duration-700">
      
      {/* Hero Score Card */}
      <div className="bg-slate-900/80 backdrop-blur-md rounded-2xl p-8 border border-slate-800 shadow-2xl relative overflow-hidden">
        {/* Background Decorative Element */}
        <div className={`absolute -top-10 -right-10 w-64 h-64 rounded-full blur-3xl opacity-10 ${getScoreBg(result.overallAuditScore).replace('/10', '')}`}></div>

        <div className="flex flex-col md:flex-row items-center gap-8 relative z-10">
          <div className="flex-shrink-0 relative group">
             <div className={`w-36 h-36 rounded-full border-8 flex items-center justify-center transition-all duration-500 transform group-hover:scale-105 ${getScoreColor(result.overallAuditScore)} ${getScoreBg(result.overallAuditScore)}`}>
               <div className="text-center">
                 <span className="block text-6xl font-black tracking-tighter">{result.overallAuditScore}</span>
                 <span className="text-xs uppercase font-bold tracking-widest opacity-60">/ 10</span>
               </div>
             </div>
          </div>
          
          <div className="flex-grow text-center md:text-left space-y-4">
            <div>
              <h3 className="text-xl font-bold text-slate-400 uppercase tracking-wide mb-1">Top Recommendation</h3>
              <p className="text-2xl font-bold text-white leading-tight">{result.topRecommendation}</p>
            </div>
            
            <div className="bg-gradient-to-r from-yellow-500/10 to-transparent border-l-4 border-yellow-500 p-3 rounded-r-lg">
              <div className="flex items-center gap-2 text-yellow-400 font-semibold">
                <Award className="w-5 h-5" />
                <span>{result.zeroApiFeatureReward}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Critical Feedback Sections */}
      <div className="grid grid-cols-1 gap-6">
        <h3 className="text-2xl font-bold text-white flex items-center">
          <ShieldAlert className="w-6 h-6 mr-3 text-blue-500" />
          Critical Analysis (40-Point Synthesis)
        </h3>
        
        {result.criticalFeedbackSections.map((section, idx) => (
          <div key={idx} className="bg-slate-900/50 rounded-xl border border-slate-800 overflow-hidden hover:border-slate-700 transition-all">
            <div className="p-6 border-b border-slate-800/50 flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <div className={`w-12 h-12 rounded-lg flex items-center justify-center font-bold text-xl ${getScoreBg(section.score)} ${getScoreColor(section.score).replace('border-', '')}`}>
                  {section.score}
                </div>
                <h4 className="text-lg font-bold text-white">{section.area}</h4>
              </div>
            </div>
            
            <div className="p-6 grid md:grid-cols-2 gap-8">
              {/* Critique */}
              <div>
                <h5 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Expert Critique</h5>
                <p className="text-slate-300 text-sm leading-relaxed">
                  {section.critique}
                </p>
              </div>

              {/* Fix */}
              <div className="bg-slate-950/50 rounded-lg p-4 border border-slate-800">
                <div className="flex justify-between items-center mb-2">
                  <h5 className="text-xs font-bold text-green-400 uppercase tracking-wider flex items-center">
                    <Zap className="w-3 h-3 mr-1" /> Actionable Rewrite
                  </h5>
                  <button 
                    onClick={() => navigator.clipboard.writeText(section.actionableRewrite)}
                    className="text-xs flex items-center text-slate-500 hover:text-white transition-colors"
                  >
                    <Copy className="w-3 h-3 mr-1" /> Copy
                  </button>
                </div>
                <p className="font-mono text-sm text-green-300 break-words">
                  {section.actionableRewrite}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Generated Variants Section */}
      {result.generatedVariants && result.generatedVariants.length > 0 && (
        <div className="bg-slate-900/50 rounded-xl border border-slate-800 p-6 animate-in fade-in slide-in-from-bottom-4">
          <h3 className="text-xl font-bold text-white mb-4 flex items-center">
             <Zap className="w-5 h-5 mr-2 text-yellow-400" />
             AI-Generated Title Variants
          </h3>
          <div className="space-y-3">
            {result.generatedVariants.map((variant, idx) => (
              <div key={idx} className="flex items-center justify-between bg-slate-950 p-4 rounded-lg border border-slate-800 hover:border-blue-500/30 transition-colors">
                <span className="text-sm font-mono text-slate-300 truncate mr-4">{variant}</span>
                 <button 
                    onClick={() => navigator.clipboard.writeText(variant)}
                    className="flex-shrink-0 text-xs flex items-center text-blue-400 hover:text-white transition-colors py-1 px-2 rounded hover:bg-slate-800"
                  >
                    <Copy className="w-3 h-3 mr-1" /> Copy
                  </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Profit Pathway CTA */}
      <div className="bg-gradient-to-r from-indigo-900 to-blue-900 rounded-xl p-8 border border-indigo-500/30 text-center relative overflow-hidden group">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
        <div className="relative z-10">
          <h3 className="text-2xl font-bold text-white mb-2">Unlock Your Full Profit Potential</h3>
          <p className="text-indigo-200 mb-6 max-w-xl mx-auto">
             {result.profitPathway.cta} <span className="block text-xs mt-2 opacity-70">Identified Weakness: {result.profitPathway.weakness}</span>
          </p>
          <a 
            href={result.profitPathway.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center px-8 py-4 rounded-full bg-white text-blue-900 font-bold text-lg hover:bg-blue-50 transition-all transform group-hover:scale-105 shadow-xl"
          >
            Access Profit Pathway
            <ExternalLink className="w-5 h-5 ml-2" />
          </a>
        </div>
      </div>
      
      <div className="flex justify-center pt-8 pb-12">
        <button 
          onClick={() => window.location.reload()}
          className="flex items-center px-6 py-3 rounded-full bg-slate-800 hover:bg-slate-700 text-white font-medium transition-colors border border-slate-700"
        >
          Run Another Audit
          <ArrowRight className="w-4 h-4 ml-2" />
        </button>
      </div>

    </div>
  );
};