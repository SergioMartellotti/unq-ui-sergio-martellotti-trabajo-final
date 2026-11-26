import { Link } from "react-router-dom";

type ArcadeButtonVariant = "primary" | "secondary";

type ArcadeButtonProps = {
  children: string;
  // Con `to` se renderiza un link de React Router; sin `to`, un <button>.
  to?: string;
  onClick?: () => void;
  type?: "button" | "submit";
  variant?: ArcadeButtonVariant;
};

const baseClasses = `w-full max-w-[320px] px-[24px] py-[16px] border-4
                     font-arcade text-[14px] leading-[20px] text-center uppercase
                     transition-colors
                     focus-visible:outline-4 focus-visible:outline-offset-4 focus-visible:outline-error`;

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
}: ArcadeButtonProps) {
  const className = `${baseClasses} ${variantClasses[variant]}`;

  if (to) {
    return (
      <Link to={to} onClick={onClick} className={`block ${className}`}>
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
