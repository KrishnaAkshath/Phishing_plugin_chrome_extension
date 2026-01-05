
import React from 'react';
import { ScanHistory, ThreatLevel } from '../types';

interface HistoryProps {
  history: ScanHistory[];
  onSelect: (item: ScanHistory) => void;
}

const History: React.FC<HistoryProps> = ({ history, onSelect }) => {
  const getLevelBadge = (level: ThreatLevel) => {
    switch (level) {
      case ThreatLevel.SAFE: return 'bg-emerald-500/10 text-emerald-500 border-emerald-500/20';
      case ThreatLevel.CRITICAL: return 'bg-rose-500/10 text-rose-500 border-rose-500/20';
      default: return 'bg-amber-500/10 text-amber-500 border-amber-500/20';
    }
  };

  const clearHistory = async () => {
    if (typeof chrome !== 'undefined' && chrome.storage) {
      await chrome.storage.local.set({ history: [] });
    }
  };

  if (history.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center">
        <div className="w-16 h-16 bg-slate-900 border border-slate-800 rounded-2xl flex items-center justify-center mb-4 text-slate-700">
          <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path>
          </svg>
        </div>
        <h3 className="text-sm font-bold text-slate-400">Archive is Empty</h3>
        <p className="text-[10px] text-slate-600 mt-1 uppercase tracking-widest font-black">Neural scanning active</p>
      </div>
    );
  }

  return (
    <div className="space-y-4 animate-in fade-in slide-in-from-bottom-2 duration-500">
      <div className="flex items-center justify-between px-1">
        <h3 className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Neural Log</h3>
        <button onClick={clearHistory} className="text-[9px] text-slate-600 hover:text-rose-500 font-black uppercase tracking-widest transition-colors">Wipe Data</button>
      </div>
      
      <div className="space-y-2">
        {history.map((item) => (
          <div 
            key={item.id} 
            onClick={() => onSelect(item)}
            className="group flex items-center gap-4 p-4 bg-slate-900/50 border border-white/5 rounded-2xl hover:bg-slate-800/80 hover:border-white/10 cursor-pointer transition-all duration-200"
          >
            <div className={`w-2 h-10 rounded-full ${
              item.analysis.threatLevel === ThreatLevel.SAFE ? 'bg-emerald-500/20' : 
              item.analysis.threatLevel === ThreatLevel.CRITICAL ? 'bg-rose-500/20' : 'bg-amber-500/20'
            }`}></div>
            
            <div className="flex-1 min-w-0">
              <p className="text-[11px] font-mono text-slate-200 truncate">{new URL(item.analysis.url).hostname}</p>
              <div className="flex items-center gap-2 mt-1">
                <span className={`text-[8px] font-black px-2 py-0.5 rounded-md border uppercase tracking-tighter ${getLevelBadge(item.analysis.threatLevel)}`}>
                  {item.analysis.threatLevel}
                </span>
                <span className="text-[9px] text-slate-600 font-mono">{new Date(item.analysis.timestamp).toLocaleTimeString()}</span>
              </div>
            </div>

            <svg className="w-4 h-4 text-slate-700 group-hover:text-blue-500 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M9 5l7 7-7 7" />
            </svg>
          </div>
        ))}
      </div>
    </div>
  );
};

export default History;
