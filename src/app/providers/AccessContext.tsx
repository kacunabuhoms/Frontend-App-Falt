import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';
import { RolFaltantesCodigo, RolFaltantes, getRolesFaltantes } from '../../mocks/mockService';

interface AccessContextValue {
  rolPrueba: RolFaltantesCodigo;
  setRolPrueba: (rol: RolFaltantesCodigo) => void;
  hasPermission: (codigo: string) => boolean;
  roles: RolFaltantes[];
  refreshRoles: () => Promise<void>;
}

const AccessContext = createContext<AccessContextValue | undefined>(undefined);

export function AccessProvider({ children, rolInicial }: { children: React.ReactNode; rolInicial: RolFaltantesCodigo }) {
  const [rolPrueba, setRolPrueba] = useState<RolFaltantesCodigo>(rolInicial);
  const [roles, setRoles] = useState<RolFaltantes[]>([]);

  const refreshRoles = useCallback(async () => {
    const data = await getRolesFaltantes();
    setRoles(data);
  }, []);

  useEffect(() => {
    refreshRoles();
  }, [refreshRoles]);

  const hasPermission = useCallback((codigo: string): boolean => {
    const rol = roles.find(r => r.codigo === rolPrueba);
    return rol ? rol.permisos.includes(codigo) : false;
  }, [roles, rolPrueba]);

  return (
    <AccessContext.Provider value={{ rolPrueba, setRolPrueba, hasPermission, roles, refreshRoles }}>
      {children}
    </AccessContext.Provider>
  );
}

export function useAccess(): AccessContextValue {
  const context = useContext(AccessContext);
  if (context === undefined) {
    throw new Error('useAccess must be used within an AccessProvider');
  }
  return context;
}
