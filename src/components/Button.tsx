interface ButtonProps {
  children: React.ReactNode;
  variant?: 'default' | 'outline';
  onClick?: () => void;
  className?: string;
}

export function Button({ children, variant = 'default', onClick, className = '' }: ButtonProps) {
  const baseStyles = "inline-flex items-center justify-center gap-1.5 rounded-full h-10 px-4 font-[family-name:var(--font-primary)] text-sm font-medium shadow-[0_1px_1.75px_rgba(0,0,0,0.05)]";

  const variantStyles = {
    default: "bg-[var(--primary)] text-[var(--primary-foreground)]",
    outline: "bg-[var(--background)] text-[var(--foreground)] border border-[var(--border)]"
  };

  return (
    <button
      onClick={onClick}
      className={`${baseStyles} ${variantStyles[variant]} ${className}`}
    >
      {children}
    </button>
  );
}
