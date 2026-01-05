
import React from 'react';
import { PhishingAnalysis, ThreatLevel } from '../types';

interface AnalysisResultProps {
  analysis: PhishingAnalysis;
  onReset: () => void;
}

const AnalysisResult: React.FC<AnalysisResultProps> = ({ analysis, onReset }) => {
  const isHighRisk = analysis.threatLevel === ThreatLevel.HIGH || analysis.threatLevel === ThreatLevel.CRITICAL;

  const getThreatUI = (level: ThreatLevel) => {
    switch (level) {
      case ThreatLevel.SAFE: 
        return { 
          color: 'text-emerald-400', 
          bg: 'bg-emerald-500/10', 
          border: 'border-emerald-500/20', 
          highlight: 'bg-emerald-500/20 text-emerald-200',
          icon: 'M9 12.75 11.25 15 15 9.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z', 
          label: 'VERIFIED SAFE' 
        };
      case ThreatLevel.HIGH: 
      case ThreatLevel.CRITICAL: 
        return { 
          color: 'text-rose-500', 
          bg: 'bg-rose-500/15', 
          border: 'border-rose-500/30', 
          highlight: 'bg-rose-500/30 text-rose-200',
          icon: 'M12 9v3.75m0 3.75h.008v.008H12v-.008zM9.75 3h4.5c.621 0 1.125.504 1.125 1.125v4.5c0 .621-.504 1.125-1.125 1.125h-4.5A1.125 1.125 0 018.625 8.625v-4.5C8.625 3.504 9.128 3 9.75 3z', 
          label: 'THREAT DETECTED' 
        };
      default: 
        return { 
          color: 'text-amber-400', 
          bg: 'bg-amber-500/10', 
          border: 'border-amber-500/20', 
          highlight: 'bg-amber-500/20 text-amber-200',
          icon: 'M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126zM12 15.75h.007v.008H12v-.008z', 
          label: 'SUSPICIOUS SITE' 
        };
    }
  };

  const ui = getThreatUI(analysis.threatLevel);

  const renderHighlightedExplanation = () => {
    if (!analysis.indicators.length) return analysis.explanation;
    const sortedIndicators = [...analysis.indicators].sort((a, b) => b.length - a.length);
    const pattern = new RegExp(`(${sortedIndicators.map(i => i.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|')})`, 'gi');
    const parts = analysis.explanation.split(pattern);
    return parts.map((part, i) => {
      const isMatch = sortedIndicators.some(ind => ind.toLowerCase() === part.toLowerCase());
      if (isMatch) {
        return <span key={i} className={`px-1.5 py-0.5 rounded-md font-black mx-0.5 shadow-sm border border-white/10 ${ui.highlight}`}>{part}</span>;
      }
      return <span key={i}>{part}</span>;
    });
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6 animate-in slide-in-from-right-8 duration-500 pb-10">
      <div className="flex items-center justify-between">
        <button 
          onClick={onReset}
          className="text-slate-500 hover:text-white flex items-center gap-2 text-[10px] font-black transition-colors uppercase tracking-widest"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M15 19l-7-7 7-7" /></svg>
          Back to Live
        </button>
        <div className="text-slate-600 text-[10px] font-mono font-bold">{new Date(analysis.timestamp).toLocaleTimeString()}</div>
      </div>

      <div className={`p-8 rounded-[2.5rem] border-2 ${ui.border} ${ui.bg} flex flex-col items-center gap-6 shadow-2xl relative overflow-hidden`}>
        <div className={`absolute -top-10 -right-10 w-40 h-40 ${ui.bg} blur-[80px] rounded-full opacity-40`}></div>
        
        <div className="flex flex-col items-center relative z-10">
          <div className={`w-24 h-24 rounded-full border-2 ${ui.border} flex items-center justify-center relative overflow-hidden bg-slate-950/60 shadow-inner`}>
             <svg className={`w-12 h-12 ${ui.color}`} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d={ui.icon}></path></svg>
          </div>
          <div className={`mt-4 font-black text-xl tracking-tighter ${ui.color}`}>{ui.label}</div>
          <div className="mt-1 text-slate-500 text-[9px] font-black uppercase tracking-[0.2em]">Neural Accuracy: {(analysis.confidence * 100).toFixed(0)}%</div>
        </div>

        <div className="w-full space-y-5 relative z-10">
          <div className="space-y-1.5">
            <h3 className="text-slate-500 text-[9px] font-black uppercase tracking-widest">Target Domain</h3>
            <a 
              href={analysis.url} 
              target="_blank" 
              rel="noopener noreferrer"
              className="group block bg-slate-950/80 p-3.5 rounded-2xl border border-slate-800 break-all font-mono text-[11px] text-slate-300 leading-tight hover:bg-slate-900 hover:border-slate-700 hover:text-white transition-all duration-200 cursor-pointer relative overflow-hidden"
            >
              <div className="relative z-10 flex items-center justify-between gap-2">
                <span className="flex-1">{analysis.url}</span>
                <svg className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity duration-200 text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                </svg>
              </div>
            </a>
          </div>

          <div className="space-y-1.5">
            <h3 className="text-slate-500 text-[9px] font-black uppercase tracking-widest">Expert Verdict</h3>
            <div className="text-slate-100 text-xs leading-relaxed bg-slate-950/40 p-4 rounded-2xl border border-white/5">
              {renderHighlightedExplanation()}
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            {analysis.indicators.map((ind, idx) => (
              <span key={idx} className={`px-2.5 py-1 rounded-lg border text-[9px] font-black uppercase tracking-tight transition-all duration-300 ${ui.highlight} border-white/5`}>
                {ind}
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className={`rounded-3xl p-6 border transition-colors duration-500 ${
        isHighRisk ? 'bg-rose-500/5 border-rose-500/20' : 'bg-slate-900 border-slate-800'
      }`}>
        <h3 className={`text-[10px] font-black mb-3 flex items-center gap-2 uppercase tracking-widest ${isHighRisk ? 'text-rose-400' : 'text-blue-400'}`}>
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
          PhishGuard Recommendation
        </h3>
        <p className="text-xs text-slate-300 leading-relaxed font-medium italic">
          "{analysis.recommendation}"
        </p>
      </div>
    </div>
  );
};

export default AnalysisResult;
