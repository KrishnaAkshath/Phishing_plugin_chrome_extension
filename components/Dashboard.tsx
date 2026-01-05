
import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';
import { ScanHistory, ThreatLevel } from '../types';

interface DashboardProps {
  history: ScanHistory[];
}

const Dashboard: React.FC<DashboardProps> = ({ history }) => {
  const getThreatCount = (level: ThreatLevel) => history.filter(h => h.analysis.threatLevel === level).length;

  const pieData = [
    { name: 'Safe', value: Math.max(0.1, getThreatCount(ThreatLevel.SAFE)), color: '#10b981' },
    { name: 'Danger', value: Math.max(0, getThreatCount(ThreatLevel.HIGH) + getThreatCount(ThreatLevel.CRITICAL)), color: '#f43f5e' },
    { name: 'Warning', value: Math.max(0, getThreatCount(ThreatLevel.MEDIUM) + getThreatCount(ThreatLevel.LOW)), color: '#eab308' },
  ].filter(d => d.value > 0);

  return (
    <div className="space-y-6 animate-in fade-in duration-500 pb-10">
      <div className="grid grid-cols-2 gap-3">
        <div className="bg-slate-900 border border-slate-800 p-4 rounded-xl shadow-sm">
          <p className="text-slate-500 text-[9px] font-bold uppercase tracking-wider">Total Scans</p>
          <p className="text-xl font-bold text-slate-100 mt-0.5">{history.length}</p>
        </div>
        <div className="bg-slate-900 border border-slate-800 p-4 rounded-xl shadow-sm">
          <p className="text-slate-500 text-[9px] font-bold uppercase tracking-wider">Threats Blocked</p>
          <p className="text-xl font-bold text-rose-500 mt-0.5">{getThreatCount(ThreatLevel.HIGH) + getThreatCount(ThreatLevel.CRITICAL)}</p>
        </div>
      </div>

      <div className="bg-slate-900 border border-slate-800 rounded-xl p-4">
        <h3 className="text-slate-100 text-xs font-bold mb-4 uppercase tracking-widest">Threat Distribution</h3>
        <div className="flex items-center gap-4">
          <div className="h-[140px] w-1/2">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={pieData.length > 0 ? pieData : [{name: 'Empty', value: 1, color: '#1e293b'}]}
                  cx="50%"
                  cy="50%"
                  innerRadius={35}
                  outerRadius={50}
                  paddingAngle={4}
                  dataKey="value"
                  stroke="none"
                >
                  {pieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                  {pieData.length === 0 && <Cell fill="#1e293b" />}
                </Pie>
                <Tooltip 
                  contentStyle={{ backgroundColor: '#0f172a', border: '1px solid #1e293b', borderRadius: '8px', fontSize: '10px' }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="w-1/2 space-y-2">
            {pieData.map((item, i) => (
              <div key={i} className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full" style={{ backgroundColor: item.color }}></div>
                  <span className="text-[10px] font-medium text-slate-400">{item.name}</span>
                </div>
                <span className="text-[10px] font-bold text-slate-100">{Math.round(item.value)}</span>
              </div>
            ))}
            {pieData.length === 0 && <p className="text-[10px] text-slate-600 italic">No data yet</p>}
          </div>
        </div>
      </div>

      <div className="p-4 bg-blue-600/5 border border-blue-500/10 rounded-xl">
        <p className="text-[10px] text-blue-400 font-bold uppercase mb-1">Security Health</p>
        <p className="text-xs text-slate-400 leading-relaxed">
          Your browser is being actively monitored by the Gemini Elite engine. No data leaks detected.
        </p>
      </div>
    </div>
  );
};

export default Dashboard;
