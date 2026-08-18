import { ConfigSubmoduloId } from '../../_App';
import { useAccess } from '../../app/providers/AccessContext';
import { GestionAccesosView } from './GestionAccesos/GestionAccesosView';
import { CatalogoMotivosView } from './CatalogoMotivosView';
import { TiposEmbalajeView } from './TiposEmbalajeView';
import { PersonalizacionView } from './Personalizacion/PersonalizacionView';

const permisoPorSubmodulo: Record<ConfigSubmoduloId, string> = {
  accesos: 'nav:config:accesos',
  motivos: 'nav:config:motivos',
  embalaje: 'nav:config:embalaje',
  personalizacion: 'nav:config:personalizacion',
};

export function ConfiguracionModule({ activeSubmodulo }: { activeSubmodulo: ConfigSubmoduloId | null }) {
  const { hasPermission } = useAccess();

  if (!activeSubmodulo) {
    return (
      <div className="flex items-center justify-center h-full text-slate-400 text-sm">
        Selecciona una sección de Configuración en el menú.
      </div>
    );
  }

  if (!hasPermission(permisoPorSubmodulo[activeSubmodulo])) {
    return (
      <div className="flex items-center justify-center h-full text-slate-400 text-sm">
        No tienes acceso a esta sección con el rol de prueba actual.
      </div>
    );
  }

  return (
    <>
      {activeSubmodulo === 'accesos' && <GestionAccesosView />}
      {activeSubmodulo === 'motivos' && <CatalogoMotivosView />}
      {activeSubmodulo === 'embalaje' && <TiposEmbalajeView />}
      {activeSubmodulo === 'personalizacion' && <PersonalizacionView />}
    </>
  );
}
