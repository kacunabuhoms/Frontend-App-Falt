import React, { createContext, useContext, useState } from 'react';
import { EmpleadoAcceso } from '../../mocks/mockService';

interface AuthContextValue {
  currentEmpleado: EmpleadoAcceso | null;
  login: (empleado: EmpleadoAcceso) => void;
  logout: () => void;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [currentEmpleado, setCurrentEmpleado] = useState<EmpleadoAcceso | null>(null);

  const login = (empleado: EmpleadoAcceso) => setCurrentEmpleado(empleado);
  const logout = () => setCurrentEmpleado(null);

  return (
    <AuthContext.Provider value={{ currentEmpleado, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth(): AuthContextValue {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
