import { LayoutDashboard, CheckSquare, Clock, Settings, Heart, ChevronDown, LogOut } from 'lucide-react';
import { ModuleId, ConfigSubmoduloId } from '../../_App';
import { logoBuhoBase64 } from '../../assets/logoBuhoBase64';
import { useState } from 'react';
import { useHeartbeatStatus } from '../providers/HeartbeatStatusContext';
import { setDebugForceOffline, isDebugForceOffline } from '../../services/lockService';
import { useAccess } from '../providers/AccessContext';
import { RolFaltantesCodigo } from '../../mocks/mockService';
import { useAuth } from '../providers/AuthContext';

const topLevelItems = [
  { id: 'dashboard' as const, label: 'Dashboard', icon: LayoutDashboard, permiso: 'nav:dashboard' },
  { id: 'validacion' as const, label: 'Validación de tickets', icon: CheckSquare, permiso: 'nav:validacion' },
  { id: 'seguimiento' as const, label: 'Seguimiento', icon: Clock, permiso: 'nav:seguimiento' },
];

const configSubItems: { id: ConfigSubmoduloId; label: string; permiso: string }[] = [
  { id: 'accesos', label: 'Gestión de accesos', permiso: 'nav:config:accesos' },
  { id: 'motivos', label: 'Catálogo de motivos', permiso: 'nav:config:motivos' },
  { id: 'embalaje', label: 'Tipos de embalaje', permiso: 'nav:config:embalaje' },
  { id: 'personalizacion', label: 'Personalización', permiso: 'nav:config:personalizacion' },
];

const rolesPrueba: { id: RolFaltantesCodigo; label: string }[] = [
  { id: 'auxiliar', label: 'Auxiliar' },
  { id: 'admin', label: 'Admin' },
  { id: 'developer', label: 'Developer' },
];

interface SidebarProps {
  activeModule: ModuleId;
  onChangeModule: (id: ModuleId) => void;
  activeConfigSubmodulo: ConfigSubmoduloId | null;
  onSelectConfigSubmodulo: (id: ConfigSubmoduloId) => void;
}

export function Sidebar({ activeModule, onChangeModule, activeConfigSubmodulo, onSelectConfigSubmodulo }: SidebarProps) {
  const { currentEmpleado, logout } = useAuth();
  const [imageError, setImageError] = useState(false);
  const { status } = useHeartbeatStatus();
  const [debugOffline, setDebugOffline] = useState(isDebugForceOffline());
  const { hasPermission, rolPrueba, setRolPrueba } = useAccess();
  const [configExpanded, setConfigExpanded] = useState(activeModule === 'configuracion');

  const toggleDebugOffline = () => {
    const next = !debugOffline;
    setDebugForceOffline(next);
    setDebugOffline(next);
  };

  const visibleTopLevel = topLevelItems.filter(item => hasPermission(item.permiso));
  const visibleConfigSub = configSubItems.filter(item => hasPermission(item.permiso));
  const showConfig = hasPermission('nav:config');

  return (
    <aside className="w-[220px] bg-sidebar border-r border-[rgba(255,255,255,0.05)] flex flex-col flex-shrink-0">
      <div className="h-14 w-full flex items-center justify-center border-b border-[rgba(255,255,255,0.05)] overflow-hidden relative">
        {!imageError ? (
          <img
            src={logoBuhoBase64}
            alt="Búho Logistics"
            className="absolute w-[180px] max-w-none top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
            onError={() => setImageError(true)}
          />
        ) : (
          <div className="font-bold text-[18px] text-white tracking-wide flex items-center gap-2">
            <div className="w-6 h-6 rounded-md bg-[#7C3AED] flex items-center justify-center">
              <span className="text-white text-[12px]">B</span>
            </div>
            Búho Logistics
          </div>
        )}
      </div>
      <nav className="flex-1 py-4 px-3 space-y-1 overflow-y-auto">
        {visibleTopLevel.map(item => {
          const isActive = item.id === activeModule;
          return (
            <button
              key={item.id}
              onClick={() => onChangeModule(item.id)}
              className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg transition-colors text-[13px] font-medium ${
                isActive ? 'bg-[#7C3AED] text-white' : 'text-[#94A3B8] hover:bg-[rgba(255,255,255,0.05)] hover:text-white'
              }`}
            >
              <item.icon size={18} className={isActive ? 'text-white' : 'text-[#94A3B8]'} />
              {item.label}
            </button>
          );
        })}

        {showConfig && (
          <div className="space-y-1">
            <button
              onClick={() => setConfigExpanded(prev => !prev)}
              className="w-full flex items-center justify-between px-3 py-2 rounded-lg transition-colors text-[13px] font-medium text-[#94A3B8] hover:bg-[rgba(255,255,255,0.05)] hover:text-white"
            >
              <div className="flex items-center gap-3">
                <Settings size={18} className="text-[#94A3B8]" />
                Configuración
              </div>
              <ChevronDown size={16} className={`transition-transform duration-200 ${configExpanded ? 'rotate-180' : ''}`} />
            </button>
            {configExpanded && (
              <div className="flex flex-col mt-1">
                {visibleConfigSub.map(item => {
                  const isActive = activeModule === 'configuracion' && activeConfigSubmodulo === item.id;
                  return (
                    <button
                      key={item.id}
                      onClick={() => onSelectConfigSubmodulo(item.id)}
                      className={`-mx-3 px-12 py-2.5 text-[13px] w-[calc(100%+1.5rem)] text-left transition-colors ${
                        isActive ? 'bg-[#7C3AED] text-white font-medium' : 'bg-white/5 text-[#94A3B8] hover:bg-white/10 hover:text-white'
                      }`}
                    >
                      {item.label}
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        )}
      </nav>

      <div className="px-4 pb-3 space-y-1.5">
        <div className="text-[10px] uppercase text-[#64748B] px-1">🧪 Rol de prueba</div>
        <div className="grid grid-cols-3 gap-1">
          {rolesPrueba.map(r => (
            <button
              key={r.id}
              onClick={() => setRolPrueba(r.id)}
              className={`text-[10.5px] px-1.5 py-1 rounded border transition-colors ${
                rolPrueba === r.id
                  ? 'bg-[#7C3AED]/20 border-[#7C3AED] text-white'
                  : 'border-dashed border-[#334155] text-[#64748B] hover:text-white hover:border-[#475569]'
              }`}
            >
              {r.label}
            </button>
          ))}
        </div>
        <button
          onClick={toggleDebugOffline}
          className={`w-full text-[11px] px-2 py-1.5 rounded border transition-colors text-left ${
            debugOffline
              ? 'bg-red-500/10 border-red-500 text-red-400'
              : 'border-dashed border-[#334155] text-[#64748B] hover:text-white hover:border-[#475569]'
          }`}
        >
          🧪 {debugOffline ? 'Conexión simulada: OFFLINE' : 'Simular pérdida de conexión (prueba)'}
        </button>
      </div>

      <div className="p-4 border-t border-[rgba(255,255,255,0.05)] flex items-center gap-3 bg-sidebar">
        <div className="w-8 h-8 rounded-full bg-[#334155] border border-[#7C3AED] flex items-center justify-center text-white font-semibold text-[13px] flex-shrink-0">
          {currentEmpleado?.nombre.charAt(0) ?? 'U'}
        </div>
        <div className="flex-1 min-w-0">
          <div className="text-white text-[13px] font-semibold truncate" title={currentEmpleado?.nombre}>{currentEmpleado?.nombre}</div>
          <div className="text-[#64748B] text-[10px] uppercase truncate">Rol de prueba: {rolesPrueba.find(r => r.id === rolPrueba)?.label}</div>
        </div>
        <button onClick={logout} title="Cerrar sesión" className="text-[#64748B] hover:text-white flex-shrink-0">
          <LogOut size={15} />
        </button>
        {status !== 'idle' && (
          <div className="relative group">
            <Heart
              size={16}
              fill="currentColor"
              className={`flex-shrink-0 ${status === 'ok' ? 'heartbeat-led-ok' : 'heartbeat-led-error'}`}
            />
            {status === 'error' && (
              <div className="absolute bottom-full right-0 mb-2 hidden group-hover:block w-max max-w-[180px] bg-slate-900 text-white text-[11px] rounded-lg px-2.5 py-1.5 shadow-lg z-10">
                Falló al establecer conexión
              </div>
            )}
          </div>
        )}
      </div>
    </aside>
  );
}
