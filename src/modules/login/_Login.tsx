import { useState } from 'react';
import { LoginButton } from './LoginButton';
import { AccountPicker } from './AccountPicker';
import { SinAccesoScreen } from './SinAccesoScreen';

type Paso = 'boton' | 'selector' | 'sin_acceso';

export function LoginScreen() {
  const [paso, setPaso] = useState<Paso>('boton');

  return (
    <div className="flex h-screen w-full">
      <div className="flex-1 bg-[#111113] flex flex-col items-center justify-center gap-3">
        <div className="w-12 h-12 rounded-xl bg-[#7C3AED] flex items-center justify-center text-white font-bold text-lg">B</div>
        <div className="text-[#94A3B8] text-[13px]">App de Faltantes</div>
      </div>
      <div className="flex-1 bg-[#F7F7F8] flex flex-col items-center justify-center p-8">
        {paso === 'boton' && <LoginButton onIniciando={() => setPaso('selector')} />}
        {paso === 'selector' && <AccountPicker onSinAcceso={() => setPaso('sin_acceso')} />}
        {paso === 'sin_acceso' && <SinAccesoScreen onVolver={() => setPaso('boton')} />}
      </div>
    </div>
  );
}
