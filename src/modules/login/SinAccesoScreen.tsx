export function SinAccesoScreen({ onVolver }: { onVolver: () => void }) {
  return (
    <div className="flex flex-col items-center gap-3 text-center max-w-xs">
      <div className="text-[13px] font-semibold text-[#0F172A]">No tienes acceso a esta aplicación</div>
      <div className="text-[12px] text-[#64748B]">
        Tu cuenta no tiene un rol asignado que te permita entrar. Contacta a un administrador.
      </div>
      <button onClick={onVolver} className="text-[#7C3AED] text-[12px] font-medium mt-2">
        Volver
      </button>
    </div>
  );
}
