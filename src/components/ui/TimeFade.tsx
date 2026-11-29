import type { ReactNode } from "react";

type TimeFadeProps = {
  // 1 = normal; menos de 1 = más oscuro.
  opacity: number;
  children: ReactNode;
  className?: string;
  testId?: string;
};

// Envuelve lo que se va apagando con el tiempo del turno. La transición de 1 s
// hace que el cambio de cada segundo se vea continuo, no a saltos.
export default function TimeFade({ opacity, children, className = "", testId }: TimeFadeProps) {
  return (
    <div
      data-testid={testId}
      style={{ opacity }}
      className={`transition-opacity duration-1000 ease-linear motion-reduce:transition-none ${className}`}
    >
      {children}
    </div>
  );
}
