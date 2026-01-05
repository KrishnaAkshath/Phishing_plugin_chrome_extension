
import React from 'react';

interface LayoutProps {
  children: React.ReactNode;
  activeTab: 'scanner' | 'dashboard' | 'history';
  onTabChange: (tab: 'scanner' | 'dashboard' | 'history') => void;
  isShieldActive: boolean;
  onToggleShield: () => void;
}

const Layout: React.FC<LayoutProps> = ({ children, activeTab, onTabChange, isShieldActive, onToggleShield }) => {
  return (
    <div className="flex flex-col h-full bg-[#020617] text-slate-100 overflow-hidden">
      {/* Premium Header */}
      <header className="px-6 py-5 flex items-center justify-between border-b border-white/5 bg-slate-900/20 backdrop-blur-xl relative z-50">
        <div className="flex items-center gap-3">
          <div className={`w-9 h-9 rounded-xl flex items-center justify-center shadow-2xl transition-all duration-700 ${
            isShieldActive ? 'bg-blue-600 shadow-blue-600/20 rotate-0' : 'bg-slate-800 grayscale rotate-12'
          }`}>
            <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
            </svg>
          </div>
          <div className="flex flex-col">
            <h1 className="font-black text-sm tracking-tighter leading-none">PHISHGUARD <span className="text-blue-500">AI</span></h1>
            <div className="flex items-center gap-1.5 mt-0.5">
               <span className="text-[8px] font-black text-slate-500 uppercase tracking-widest">Elite Core</span>
               {isShieldActive && <div className="w-1 h-1 rounded-full bg-emerald-500 animate-pulse"></div>}
            </div>
          </div>
        </div>

        <button 
          onClick={onToggleShield}
          className={`flex items-center gap-2 px-3 py-1.5 rounded-full border transition-all duration-300 group ${
            isShieldActive 
              ? 'bg-blue-600/10 border-blue-500/30 text-blue-400' 
              : 'bg-rose-500/10 border-rose-500/30 text-rose-500'
          }`}
        >
          <span className="text-[9px] font-black uppercase tracking-widest">
            {isShieldActive ? 'ACTIVE' : 'MUTED'}
          </span>
          <div className={`w-2 h-2 rounded-full transition-all duration-500 ${
            isShieldActive ? 'bg-blue-400 animate-pulse shadow-[0_0_8px_rgba(59,130,246,1)]' : 'bg-rose-600'
          }`}></div>
        </button>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 overflow-y-auto hide-scrollbar px-6 pt-6 pb-20">
        {children}
      </main>

      {/* Floating Bottom Navigation */}
      <div className="fixed bottom-0 left-0 right-0 p-4 z-50">
        <nav className="h-16 glass-card rounded-3xl grid grid-cols-3 items-center border border-white/10 shadow-[0_20px_50px_rgba(0,0,0,0.5)]">
          {[
            { id: 'scanner', label: 'Scanner', icon: 'M13 10V3L4 14h7v7l9-11h-7z' },
            { id: 'dashboard', label: 'Insight', icon: 'M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z' },
            { id: 'history', label: 'Archive', icon: 'M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z' }
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => onTabChange(item.id as any)}
              className={`flex flex-col items-center justify-center gap-1 transition-all duration-300 ${
                activeTab === item.id 
                  ? 'text-blue-400 scale-110' 
                  : 'text-slate-500 hover:text-slate-300'
              }`}
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d={item.icon}></path>
              </svg>
              <span className="text-[9px] font-black uppercase tracking-tighter">{item.label}</span>
            </button>
          ))}
        </nav>
      </div>
    </div>
  );
};

export default Layout;
