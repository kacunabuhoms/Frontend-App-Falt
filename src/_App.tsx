/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { Sidebar } from './app/shell/Sidebar';
import { Dashboard } from './modules/dashboard/_Dashboard';
import { ValidacionModule } from './modules/validacion/_Validacion';
import { SeguimientoModule } from './modules/seguimiento/_Seguimiento';
import { ConfiguracionModule } from './modules/configuracion/_Configuracion';
import { HeartbeatStatusProvider } from './app/providers/HeartbeatStatusContext';
import { AccessProvider } from './app/providers/AccessContext';
import { AuthProvider, useAuth } from './app/providers/AuthContext';
import { LoginScreen } from './modules/login/_Login';
import { getPersonalizacionUsuario } from './mocks/mockService';
import { aplicarTema } from './theme/aplicarTema';

export type ModuleId = 'dashboard' | 'validacion' | 'seguimiento' | 'configuracion';
export type ConfigSubmoduloId = 'accesos' | 'motivos' | 'embalaje' | 'personalizacion';

function AppShell() {
  const { currentEmpleado } = useAuth();
  const [activeModule, setActiveModule] = useState<ModuleId>('validacion');
  const [activeConfigSubmodulo, setActiveConfigSubmodulo] = useState<ConfigSubmoduloId | null>(null);

  useEffect(() => {
    if (currentEmpleado) {
      getPersonalizacionUsuario(currentEmpleado.id_empleado).then(data => aplicarTema(data.temaId));
    }
  }, [currentEmpleado]);

  const handleSelectConfigSubmodulo = (submodulo: ConfigSubmoduloId) => {
    setActiveModule('configuracion');
    setActiveConfigSubmodulo(submodulo);
  };

  return (
    <div className="flex h-screen w-full bg-surface text-[#0F172A] font-sans overflow-hidden">
      <Sidebar
        activeModule={activeModule}
        onChangeModule={setActiveModule}
        activeConfigSubmodulo={activeConfigSubmodulo}
        onSelectConfigSubmodulo={handleSelectConfigSubmodulo}
      />
      <div className="flex-1 flex flex-col h-full overflow-hidden">
        <main className="flex-1 overflow-y-auto">
          {activeModule === 'dashboard' && <Dashboard />}
          {activeModule === 'validacion' && <ValidacionModule />}
          {activeModule === 'seguimiento' && <SeguimientoModule />}
          {activeModule === 'configuracion' && <ConfiguracionModule activeSubmodulo={activeConfigSubmodulo} />}
        </main>
      </div>
    </div>
  );
}

function AuthGate() {
  const { currentEmpleado } = useAuth();

  if (!currentEmpleado) {
    return <LoginScreen />;
  }

  return (
    <AccessProvider rolInicial={currentEmpleado.rol_faltantes}>
      <HeartbeatStatusProvider>
        <AppShell />
      </HeartbeatStatusProvider>
    </AccessProvider>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <AuthGate />
    </AuthProvider>
  );
}
