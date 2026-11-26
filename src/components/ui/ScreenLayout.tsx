import type { ReactNode } from "react";

type ScreenLayoutProps = {
  children: ReactNode;
};

// Contenedor de cada pantalla: ocupa todo el alto y centra el contenido
// en una columna angosta, como la pantalla de una máquina arcade.
export default function ScreenLayout({ children }: ScreenLayoutProps) {
  return (
    <main className="min-h-screen flex justify-center px-[16px] py-[32px]">
      <div className="w-full max-w-[640px] flex flex-col items-center justify-center gap-[40px]">
        {children}
      </div>
    </main>
  );
}
