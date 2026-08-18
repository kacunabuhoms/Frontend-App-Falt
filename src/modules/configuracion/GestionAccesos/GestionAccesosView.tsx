import { useState } from 'react';
import { EmpleadosTab } from './EmpleadosTab';
import { RolesTab } from './RolesTab';

type Tab = 'empleados' | 'roles';

export function GestionAccesosView() {
  const [tab, setTab] = useState<Tab>('empleados');

  return (
    <div className="p-6">
      <h1 className="text-lg font-semibold text-text-primary mb-4">Gestión de accesos</h1>
      <div className="flex gap-2 mb-4">
        <button
          onClick={() => setTab('empleados')}
          className={`px-3.5 py-1.5 rounded-md text-[13px] font-medium transition-colors ${
            tab === 'empleados' ? 'bg-brand text-white' : 'text-text-secondary hover:bg-surface'
          }`}
        >
          Empleados
        </button>
        <button
          onClick={() => setTab('roles')}
          className={`px-3.5 py-1.5 rounded-md text-[13px] font-medium transition-colors ${
            tab === 'roles' ? 'bg-brand text-white' : 'text-text-secondary hover:bg-surface'
          }`}
        >
          Roles
        </button>
      </div>
      {tab === 'empleados' && <EmpleadosTab />}
      {tab === 'roles' && <RolesTab />}
    </div>
  );
}
