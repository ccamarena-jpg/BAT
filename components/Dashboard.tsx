
import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell, PieChart, Pie, Legend } from 'recharts';
import { TrendingUp, Package, AlertCircle, CheckCircle, Ban, Users, Map as MapIcon } from 'lucide-react';
import { POSAudit, DashboardStats, StoreStatus } from '../types';

interface DashboardProps {
  audits: POSAudit[];
}

const Dashboard: React.FC<DashboardProps> = ({ audits }) => {
  const stats: DashboardStats = {
    totalAudits: audits.length,
    // Explicitly type accumulators to avoid potential inference issues with arithmetic operations
    totalMaterials: audits.reduce((acc: number, curr) => acc + (curr.items?.reduce((a: number, c) => a + c.quantity, 0) || 0), 0),
    complianceRate: audits.length > 0 
      ? Math.round((audits.reduce((acc: number, curr) => {
          const items = curr.items || [];
          const perfect = items.filter(i => i.condition === 'Perfecto Estado').length;
          return acc + (perfect / Math.max(1, items.length));
        }, 0) / audits.length) * 100)
      : 0,
    pendingActions: audits.reduce((acc: number, curr) => 
      acc + (curr.items?.filter(i => i.condition === 'Faltante' || i.condition === 'Dañado / Sucio').length || 0), 0
    ),
    totalOOS: audits.reduce((acc: number, curr) => acc + (curr.oosRecords?.filter(r => r.meetsMinStock === false).length || 0), 0),
  };

  // Avance por Promotor
  const auditorStatsMap = audits.reduce((acc, audit) => {
    acc[audit.auditorName] = (acc[audit.auditorName] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  const auditorData = Object.entries(auditorStatsMap).map(([name, count]) => ({ name, count }));

  // Tiendas con más quiebres
  const storeOosMap = audits.reduce((acc, audit) => {
    const oosCount = audit.oosRecords?.filter(r => r.meetsMinStock === false).length || 0;
    if (oosCount > 0) {
      acc[audit.storeName] = (acc[audit.storeName] || 0) + oosCount;
    }
    return acc;
  }, {} as Record<string, number>);

  // Fix: Explicitly type the map result to ensure 'count' is treated as a number in the subsequent sort operation
  const oosByStoreData = Object.entries(storeOosMap)
    .map(([name, count]) => ({ name, count: count as number }))
    .sort((a, b) => b.count - a.count)
    .slice(0, 5);

  const conditionData = [
    { name: 'Perfecto', value: audits.reduce((acc: number, a) => acc + (a.items?.filter(i => i.condition === 'Perfecto Estado').length || 0), 0), color: '#10b981' },
    { name: 'Dañado', value: audits.reduce((acc: number, a) => acc + (a.items?.filter(i => i.condition === 'Dañado / Sucio').length || 0), 0), color: '#f59e0b' },
    { name: 'Faltante', value: audits.reduce((acc: number, a) => acc + (a.items?.filter(i => i.condition === 'Faltante').length || 0), 0), color: '#ef4444' },
    { name: 'Antiguo', value: audits.reduce((acc: number, a) => acc + (a.items?.filter(i => i.condition === 'Desactualizado').length || 0), 0), color: '#6366f1' },
  ].filter(d => d.value > 0);

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <header>
        <h1 className="text-3xl font-black text-slate-900 uppercase tracking-tighter">Panel de Control</h1>
        <p className="text-slate-500 mt-1">Análisis ejecutivo de ejecución trade marketing y quiebres.</p>
      </header>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        {[
          { label: 'Auditorías', value: stats.totalAudits, icon: TrendingUp, color: 'blue' },
          { label: 'Materiales', value: stats.totalMaterials, icon: Package, color: 'indigo' },
          { label: 'Cumplimiento', value: `${stats.complianceRate}%`, icon: CheckCircle, color: 'emerald' },
          { label: 'Quiebres SKUs', value: stats.totalOOS, icon: Ban, color: 'rose' },
          { label: 'Alertas POP', value: stats.pendingActions, icon: AlertCircle, color: 'amber' },
        ].map((stat, i) => (
          <div key={i} className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100">
            <div className={`w-12 h-12 rounded-2xl bg-${stat.color}-50 flex items-center justify-center text-${stat.color}-600 mb-4`}>
              <stat.icon size={24} />
            </div>
            <div className="text-2xl font-black text-slate-900">{stat.value}</div>
            <div className="text-[10px] font-black uppercase text-slate-500 tracking-widest">{stat.label}</div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Gráfico 1: Estado de Materiales */}
        <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100">
          <h3 className="text-xs font-black uppercase tracking-widest text-slate-400 mb-6">Estado Materiales</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={conditionData} cx="50%" cy="50%" innerRadius={60} outerRadius={80} paddingAngle={5} dataKey="value">
                  {conditionData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="grid grid-cols-2 gap-2 mt-4">
            {conditionData.map((d, i) => (
              <div key={i} className="flex items-center gap-2 text-[10px] font-bold text-slate-600 uppercase">
                <div className="w-2 h-2 rounded-full" style={{ backgroundColor: d.color }}></div>
                <span>{d.name}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Gráfico 2: Avance por Promotor */}
        <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100">
          <h3 className="text-xs font-black uppercase tracking-widest text-slate-400 mb-6 flex items-center gap-2"><Users size={14} /> Avance por Promotor</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={auditorData} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#f1f5f9" />
                <XAxis type="number" hide />
                <YAxis dataKey="name" type="category" width={80} tick={{ fontSize: 10, fontWeight: 800 }} axisLine={false} tickLine={false} />
                <Tooltip cursor={{ fill: '#f8fafc' }} contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }} />
                <Bar dataKey="count" fill="#1e3a5f" radius={[0, 4, 4, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Gráfico 3: Ranking Tiendas con más Quiebres */}
        <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100">
          <h3 className="text-xs font-black uppercase tracking-widest text-slate-400 mb-6 flex items-center gap-2 text-rose-600"><AlertCircle size={14} /> Tiendas con más Quiebres</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={oosByStoreData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" tick={{ fontSize: 9, fontWeight: 700 }} axisLine={false} tickLine={false} />
                <YAxis hide />
                <Tooltip cursor={{ fill: '#f8fafc' }} contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }} />
                <Bar dataKey="count" fill="#ef4444" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
