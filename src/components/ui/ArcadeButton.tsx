import { Link } from "react-router-dom";

type ArcadeButtonVariant = "primary" | "secondary";
type ArcadeButtonSize = "full" | "compact";

type ArcadeButtonProps = {
  children: string;
  // Con `to` se renderiza un link de React Router; sin `to`, un <button>.
  to?: string;
  onClick?: () => void;
  type?: "button" | "submit";
  variant?: ArcadeButtonVariant;
  // full: ancho de columna (menús). compact: lo justo para el texto (al lado de un input).
  size?: ArcadeButtonSize;
};

// flex + items-center: si en una fila un botón ocupa dos líneas, el texto del otro queda centrado en el alto.
const baseClasses = `flex items-center justify-center border-4 font-arcade text-center uppercase transition-colors
                     focus-visible:outline-4 focus-visible:outline-offset-4 focus-visible:outline-error`;

const sizeClasses: Record<ArcadeButtonSize, string> = {
  full: "w-full max-w-[320px] px-[12px] sm:px-[24px] py-[16px] text-[14px] leading-[20px]",
  compact: "shrink-0 px-[12px] sm:px-[16px] py-[12px] text-[11px] sm:text-[12px] leading-[16px]",
};

const variantClasses: Record<ArcadeButtonVariant, string> = {
  primary: "bg-primary border-primary text-screen hover:bg-ink hover:border-ink",
  secondary: "bg-screen border-ink text-ink hover:border-primary hover:text-primary",
};

export default function ArcadeButton({
  children,
  to,
  onClick,
  type = "button",
  variant = "secondary",
  size = "full",
}: ArcadeButtonProps) {
  const className = `${baseClasses} ${sizeClasses[size]} ${variantClasses[variant]}`;

  if (to) {
    return (
      <Link to={to} onClick={onClick} className={className}>
        {children}
      </Link>
    );
  }

  return (
    <button type={type} onClick={onClick} className={className}>
      {children}
    </button>
  );
}
