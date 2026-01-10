import { ButtonHTMLAttributes } from "react";

type ButtonVariant = "primary" | "outline" | "secondary";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
}

export default function Button({
  children,
  variant = "primary",
  className = "",
  ...props
}: ButtonProps) {
  const base =
    "px-4 py-2 rounded-[var(--radius-base)] text-sm font-medium transition disabled:opacity-50 disabled:cursor-not-allowed";

  const styles: Record<ButtonVariant, string> = {
    primary: "bg-primary text-white hover:bg-green-600 active:bg-green-700",
    outline: "border border-primary text-primary hover:bg-green-50 bg-transparent",
    secondary: "bg-gray-100 text-gray-700 hover:bg-gray-200 active:bg-gray-300",
  };

  return (
    <button className={`${base} ${styles[variant]} ${className}`} {...props}>
      {children}
    </button>
  );
}
