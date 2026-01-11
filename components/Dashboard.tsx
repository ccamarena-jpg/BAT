
import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell, PieChart, Pie } from 'recharts';
import { TrendingUp, Package, AlertCircle, CheckCircle, Ban } from 'lucide-react';
import { POSAudit, DashboardStats, StoreStatus } from '../types';

interface DashboardProps {
  audits: POSAudit[];
}

const Dashboard: React.FC<DashboardProps> = ({ audits }) => {
  const stats: DashboardStats = {
    totalAudits: audits.length,
    totalMaterials: audits.reduce((acc, curr) => acc + (curr.items?.reduce((a, c) => a + c.quantity, 0) || 0), 0),
    complianceRate: audits.length > 0 
      ? Math.round((audits.reduce((acc, curr) => {
          const items = curr.items || [];
          const perfect = items.filter(i => i.condition === 'Perfecto Estado').length;
          return acc + (perfect / Math.max(1, items.length));
        }, 0) / audits.length) * 100)
      : 0,
    pendingActions: audits.reduce((acc, curr) => 
      acc + (curr.items?.filter(i => i.condition === 'Faltante' || i.condition === 'Dañado / Sucio').length || 0), 0
    ),
    totalOOS: audits.reduce((acc, curr) => acc + (curr.oosItems?.length || 0), 0),
  };

  const conditionData = [
    { name: 'Perfecto', value: audits.reduce((acc, a) => acc + (a.items?.filter(i => i.condition === 'Perfecto Estado').length || 0), 0), color: '#10b981' },
    { name: 'Dañado', value: audits.reduce((acc, a) => acc + (a.items?.filter(i => i.condition === 'Dañado / Sucio').length || 0), 0), color: '#f59e0b' },
    { name: 'Faltante', value: audits.reduce((acc, a) => acc + (a.items?.filter(i => i.condition === 'Faltante').length || 0), 0), color: '#ef4444' },
    { name: 'Antiguo', value: audits.reduce((acc, a) => acc + (a.items?.filter(i => i.condition === 'Desactualizado').length || 0), 0), color: '#6366f1' },
  ].filter(d => d.value > 0);

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <header>
        <h1 className="text-3xl font-bold text-slate-900">Vista General</h1>
        <p className="text-slate-500 mt-1">Resumen del cumplimiento de materiales en punto de venta.</p>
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
          <div key={i} className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
            <div className={`w-12 h-12 rounded-xl bg-${stat.color}-50 flex items-center justify-center text-${stat.color}-600 mb-4`}>
              <stat.icon size={24} />
            </div>
            <div className="text-2xl font-bold text-slate-900">{stat.value}</div>
            <div className="text-sm text-slate-500">{stat.label}</div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Chart 1: Condition Distribution */}
        <div className="lg:col-span-1 bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
          <h3 className="text-lg font-semibold mb-6">Estado de los Materiales</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={conditionData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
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
              <div key={i} className="flex items-center gap-2 text-xs text-slate-600">
                <div className="w-3 h-3 rounded-full" style={{ backgroundColor: d.color }}></div>
                <span>{d.name}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Activity List */}
        <div className="lg:col-span-2 bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-lg font-semibold">Auditorías Recientes</h3>
            <button className="text-sm text-blue-600 font-medium hover:underline">Ver todas</button>
          </div>
          <div className="space-y-4">
            {audits.length === 0 ? (
              <div className="text-center py-12 text-slate-400">No hay auditorías registradas aún.</div>
            ) : (
              audits.slice(0, 5).map((audit) => (
                <div key={audit.id} className="flex items-center justify-between p-4 rounded-xl border border-slate-50 bg-slate-50/50 hover:bg-slate-50 transition-colors">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-bold relative">
                      {audit.storeName.charAt(0)}
                      <div className={`absolute -bottom-1 -right-1 w-4 h-4 rounded-full border-2 border-white ${audit.storeStatus === StoreStatus.OPEN ? 'bg-green-500' : 'bg-red-500'}`}></div>
                    </div>
                    <div>
                      <div className="font-semibold text-slate-900">{audit.storeName}</div>
                      <div className="text-xs text-slate-500">
                        {new Date(audit.timestamp).toLocaleDateString()} • {audit.items?.length || 0} materiales • {audit.oosItems?.length || 0} quiebres
                      </div>
                    </div>
                  </div>
                  <div className="hidden sm:block text-right">
                    <div className="text-sm text-slate-600">{audit.auditorName}</div>
                    <div className="text-xs text-slate-400">{audit.storeStatus}</div>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
