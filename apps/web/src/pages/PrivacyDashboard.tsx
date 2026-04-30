import React from 'react';
import { 
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  BarChart, Bar, Cell
} from 'recharts';
import { 
  ShieldCheck, 
  EyeOff, 
  UserCheck, 
  Activity, 
  Database,
  Lock,
  AlertTriangle,
  Globe,
  FileText
} from 'lucide-react';

const complianceData = [
  { month: 'Jan', score: 62, risk: 45 },
  { month: 'Feb', score: 65, risk: 42 },
  { month: 'Mar', score: 72, risk: 35 },
  { month: 'Apr', score: 78, risk: 30 },
  { month: 'May', score: 85, risk: 22 },
  { month: 'Jun', score: 92, risk: 15 },
  { month: 'Jul', score: 98, risk: 8 },
];

const KPI_CARDS = [
  { title: 'Privacy Score', value: '98/100', trend: '+12% Month', color: 'blue', icon: ShieldCheck },
  { title: 'PII Elements', value: '1,248k', trend: 'Mapped & Tagged', color: 'violet', icon: Database },
  { title: 'Active Consents', value: '84.2k', trend: '98% Granular', color: 'emerald', icon: UserCheck },
  { title: 'DSAR Latency', value: '2.4 Days', trend: 'Target: 4.0', color: 'blue', icon: FileText },
];

const PrivacyDashboard = () => {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">Privacy by Design Intelligence</h1>
          <p className="text-slate-400">Strategic oversight of data protection patterns and compliance enforcement.</p>
        </div>
        <div className="flex gap-2">
          <button className="bg-slate-800 hover:bg-slate-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-all">
            Export GDPR Audit
          </button>
          <button className="bg-blue-600 hover:bg-blue-500 text-white px-4 py-2 rounded-lg text-sm font-medium transition-all">
            Trigger Privacy Scan
          </button>
        </div>
      </div>

      {/* KPI Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {KPI_CARDS.map((card) => (
          <div key={card.title} className="bg-slate-900 border border-slate-800 p-6 rounded-2xl relative group hover:border-slate-700 transition-all">
            <div className="flex justify-between items-start">
              <div className={`p-2 bg-${card.color}-600/10 rounded-lg`}>
                <card.icon className={`w-6 h-6 text-${card.color}-400`} />
              </div>
              <div className={`text-xs font-medium text-slate-400`}>
                {card.trend}
              </div>
            </div>
            <div className="mt-4">
              <p className="text-sm text-slate-500 font-medium">{card.title}</p>
              <p className="text-3xl font-bold text-white mt-1">{card.value}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Compliance Trend */}
        <div className="lg:col-span-2 bg-slate-900 border border-slate-800 p-6 rounded-2xl">
          <h3 className="text-lg font-bold text-white mb-6">Privacy Maturity Trajectory</h3>
          <div className="h-80 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={complianceData}>
                <defs>
                  <linearGradient id="colorScore" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.8}/>
                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
                <XAxis dataKey="month" stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#0f172a', border: '1px solid #1e293b', borderRadius: '8px' }}
                />
                <Area type="monotone" dataKey="score" stroke="#3b82f6" fill="url(#colorScore)" name="Privacy Score (%)" />
                <Area type="monotone" dataKey="risk" stroke="#ef4444" fill="transparent" strokeDasharray="5 5" name="Risk Exposure" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Data Subject Rights Status */}
        <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl flex flex-col">
          <h3 className="text-lg font-bold text-white mb-6">DSAR Pipeline Status</h3>
          <div className="flex-1 space-y-6">
            {[
              { name: 'Access Requests', count: 12, total: 15, color: 'bg-blue-500' },
              { name: 'Deletion Requests', count: 8, total: 10, color: 'bg-rose-500' },
              { name: 'Portability Requests', count: 4, total: 5, color: 'bg-violet-500' },
              { name: 'Correction Requests', count: 2, total: 2, color: 'bg-emerald-500' },
              { name: 'Objection Requests', count: 1, total: 3, color: 'bg-amber-500' },
            ].map((req) => (
              <div key={req.name} className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-slate-300 font-medium">{req.name}</span>
                  <span className="text-slate-400">{req.count}/{req.total} Done</span>
                </div>
                <div className="h-2 w-full bg-slate-800 rounded-full overflow-hidden">
                  <div className={`h-full ${req.color}`} style={{ width: `${(req.count/req.total)*100}%` }}></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Privacy Violations Feed */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden">
        <div className="p-6 border-b border-slate-800 flex items-center justify-between">
          <h3 className="text-lg font-bold text-white">Privacy Drift & Policy Violations</h3>
          <button className="text-blue-400 hover:text-blue-300 text-sm font-medium">Clear All Alerts</button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-slate-800/50 text-slate-400 text-xs uppercase tracking-wider">
              <tr>
                <th className="px-6 py-4 font-semibold">Violation Type</th>
                <th className="px-6 py-4 font-semibold">Asset/Service</th>
                <th className="px-6 py-4 font-semibold">Pattern</th>
                <th className="px-6 py-4 font-semibold">Severity</th>
                <th className="px-6 py-4 font-semibold">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800">
              {[
                { type: 'Unmasked PII in Logs', asset: 'payments-service', pattern: 'Anonymization', severity: 'CRITICAL', status: 'BLOCKING' },
                { type: 'Missing Processing Consent', asset: 'analytics-v2', pattern: 'Consent', severity: 'HIGH', status: 'AUDITING' },
                { type: 'Data Retention Overrun', asset: 'user-sessions-db', pattern: 'Lifecycle', severity: 'MEDIUM', status: 'PENDING_DELETE' },
                { type: 'Insecure PII Storage', asset: 'marketing-leads', pattern: 'By-Default', severity: 'HIGH', status: 'ENFORCING' },
              ].map((row, i) => (
                <tr key={i} className="hover:bg-slate-800/50 transition-all group">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <AlertTriangle className={`w-4 h-4 ${row.severity === 'CRITICAL' ? 'text-rose-500' : 'text-amber-500'}`} />
                      <span className="text-sm font-medium text-slate-300">{row.type}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm text-slate-400">{row.asset}</td>
                  <td className="px-6 py-4">
                    <span className="text-xs text-slate-300 bg-slate-800 px-2 py-1 rounded border border-slate-700">{row.pattern}</span>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`px-2 py-1 rounded text-[10px] font-bold uppercase ${
                      row.severity === 'CRITICAL' ? 'bg-rose-500/10 text-rose-400' : 'bg-amber-500/10 text-amber-400'
                    }`}>{row.severity}</span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <div className={`w-2 h-2 rounded-full ${row.status === 'BLOCKING' ? 'bg-rose-500' : 'bg-blue-500'}`}></div>
                      <span className="text-xs text-slate-300">{row.status}</span>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default PrivacyDashboard;
