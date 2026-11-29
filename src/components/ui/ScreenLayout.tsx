import type { ReactNode } from "react";

type ScreenLayoutAlign = "center" | "top";

type ScreenLayoutProps = {
  children: ReactNode;
  // center: contenido centrado en el alto (menús). top: pegado arriba (partida,
  // así en el celular lo importante no queda debajo del teclado).
  align?: ScreenLayoutAlign;
};

const alignClasses: Record<ScreenLayoutAlign, string> = {
  center: "justify-center",
  top: "justify-start",
};

// Contenedor de cada pantalla: ocupa todo el alto y muestra el contenido en una
// columna angosta, como la pantalla de una máquina arcade. En el celular los
// espacios son más chicos para que entre más.
export default function ScreenLayout({ children, align = "center" }: ScreenLayoutProps) {
  return (
    <main className="min-h-screen flex justify-center px-[16px] py-[16px] sm:py-[32px]">
      <div
        className={`w-full max-w-[640px] flex flex-col items-center ${alignClasses[align]}
                    gap-[20px] sm:gap-[32px]`}
      >
        {children}
      </div>
    </main>
  );
}
