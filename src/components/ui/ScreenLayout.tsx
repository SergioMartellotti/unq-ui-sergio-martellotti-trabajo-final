import type { ReactNode } from "react";

type ScreenLayoutAlign = "center" | "top";
type ScreenLayoutSpacing = "normal" | "compact";

type ScreenLayoutProps = {
  children: ReactNode;
  // center: contenido centrado en el alto (menús). top: pegado arriba (partida,
  // así en el celular lo importante no queda debajo del teclado).
  align?: ScreenLayoutAlign;
  // compact: menos espacio entre bloques (pantallas con mucha información, como el fin de partida).
  spacing?: ScreenLayoutSpacing;
};

const alignClasses: Record<ScreenLayoutAlign, string> = {
  center: "justify-center",
  top: "justify-start",
};

const spacingClasses: Record<ScreenLayoutSpacing, string> = {
  normal: "gap-[20px] sm:gap-[32px]",
  compact: "gap-[12px] sm:gap-[16px]",
};

// Contenedor de cada pantalla: ocupa todo el alto y muestra el contenido en una
// columna angosta, como la pantalla de una máquina arcade. En el celular los
// espacios son más chicos para que entre más.
export default function ScreenLayout({ children, align = "center", spacing = "normal" }: ScreenLayoutProps) {
  return (
    <main className="min-h-screen flex justify-center px-[16px] py-[16px] sm:py-[32px]">
      <div
        className={`w-full max-w-[640px] flex flex-col items-center ${alignClasses[align]}
                    ${spacingClasses[spacing]}`}
      >
        {children}
      </div>
    </main>
  );
}
