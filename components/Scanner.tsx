
import React, { useState, useEffect } from 'react';
import { PhishingAnalysis, ThreatLevel } from '../types';

declare var chrome: any;

const Scanner: React.FC = () => {
  const [analysis, setAnalysis] = useState<PhishingAnalysis | null>(null);

  useEffect(() => {
    if (typeof chrome !== 'undefined' && chrome.tabs && chrome.tabs.query && chrome.storage && chrome.storage.local) {
      chrome.tabs.query({ active: true, currentWindow: true }, async (tabs: any) => {
        if (tabs && tabs[0]) {
          const result = await chrome.storage.local.get(`analysis_${tabs[0].id}`);
          if (result[`analysis_${tabs[0].id}`]) {
            setAnalysis(result[`analysis_${tabs[0].id}`]);
          }
        }
      });
    }
  }, []);

  const isThreat = analysis?.threatLevel === ThreatLevel.HIGH || analysis?.threatLevel === ThreatLevel.CRITICAL;

  return (
    <div className="p-6 space-y-6">
      <div className="flex flex-col items-center gap-4 text-center">
        <div className={`w-24 h-24 rounded-full border-2 flex items-center justify-center ${
          isThreat ? 'border-rose-500 threat-pulse' : 'border-emerald-500 neural-pulse'
        }`}>
          <svg className={`w-12 h-12 ${isThreat ? 'text-rose-500' : 'text-emerald-500'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
          </svg>
        </div>
        <div>
          <h2 className={`text-xl font-black uppercase tracking-widest ${isThreat ? 'text-rose-500' : 'text-emerald-500'}`}>
            {analysis?.threatLevel || 'NEURAL IDLE'}
          </h2>
          <p className="text-[10px] text-slate-500 font-bold mt-1">ACTIVE REAL-TIME MONITORING</p>
        </div>
      </div>

      {analysis ? (
        <div className="glass-card p-5 rounded-3xl space-y-3">
          <p className="text-xs text-slate-300 leading-relaxed italic">"{analysis.explanation}"</p>
          <div className="h-px bg-white/5 w-full"></div>
          <div className="flex justify-between items-center">
             <span className="text-[10px] font-black text-slate-500 uppercase">Confidence</span>
             <span className="text-sm font-mono text-emerald-400 font-bold">{(analysis.confidence * 100).toFixed(0)}%</span>
          </div>
        </div>
      ) : (
        <div className="glass-card p-5 rounded-3xl text-center">
          <p className="text-[10px] text-slate-500 font-black uppercase tracking-widest">Waiting for neural sync...</p>
        </div>
      )}
    </div>
  );
};

export default Scanner;
