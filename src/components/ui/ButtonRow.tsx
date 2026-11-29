import type { ReactNode } from "react";

type ButtonRowProps = {
  label: string;
  children: ReactNode;
};

// Fila de botones de acción (ej. "Volver" e "Iniciar"), del mismo ancho y alto.
// Si un texto no entra en el celular, pasa a dos líneas dentro de su botón.
export default function ButtonRow({ label, children }: ButtonRowProps) {
  return (
    <nav aria-label={label} className="w-full flex items-stretch justify-center gap-[12px] sm:gap-[16px]">
      {children}
    </nav>
  );
}
