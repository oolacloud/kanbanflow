import { useEffect } from 'react';
import { useHistoriasStore } from '../store/historiasStore.js';

function MetricCard({ label, value, color }) {
  return (
    <div className={`rounded-2xl p-5 shadow-sm text-white ${color}`}>
      <p className="text-3xl font-bold">{value}</p>
      <p className="text-sm mt-1 opacity-90">{label}</p>
    </div>
  );
}

export default function DashboardPage() {
  const { historias, fetchHistorias } = useHistoriasStore();

  useEffect(() => { fetchHistorias(); }, []);

  const metrics = [
    { label: 'Total de historias', value: historias.length, color: 'bg-indigo-500' },
    { label: 'Working On', value: historias.filter(h => h.status === 'Working On').length, color: 'bg-blue-500' },
    { label: 'Done', value: historias.filter(h => h.status === 'Done').length, color: 'bg-green-500' },
    { label: 'Sin asignar', value: historias.filter(h => !h.asignadoA).length, color: 'bg-yellow-500' },
    { label: 'Ready to Delivery', value: historias.filter(h => h.status === 'Ready to Delivery').length, color: 'bg-emerald-600' },
  ];

  return (
    <div className="max-w-4xl mx-auto">
      <h1 className="text-xl font-semibold mb-4">Dashboard</h1>
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
        {metrics.map(m => <MetricCard key={m.label} {...m} />)}
      </div>
    </div>
  );
}
