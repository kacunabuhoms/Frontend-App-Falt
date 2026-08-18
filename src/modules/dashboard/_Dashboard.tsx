import { LayoutDashboard } from 'lucide-react';

export function Dashboard() {
  return (
    <div className="flex flex-col items-center justify-center h-full text-slate-400">
      <LayoutDashboard size={48} className="mb-4 opacity-50" />
      <h2 className="text-xl font-medium text-slate-600">Dashboard</h2>
      <p className="text-sm mt-1">Próximamente</p>
    </div>
  );
}
