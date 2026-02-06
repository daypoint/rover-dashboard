interface LabelProps {
  children: React.ReactNode;
  variant?: 'success' | 'warning' | 'secondary';
}

export function Label({ children, variant = 'secondary' }: LabelProps) {
  const variantStyles = {
    success: "bg-[var(--color-success)] text-[var(--color-success-foreground)]",
    warning: "bg-[var(--color-warning)] text-[var(--color-warning-foreground)]",
    secondary: "bg-[var(--secondary)] text-[var(--secondary-foreground)]"
  };

  return (
    <span className={`inline-flex items-center justify-center gap-1 rounded-full px-2 py-2 font-[family-name:var(--font-primary)] text-sm leading-[1.143] ${variantStyles[variant]}`}>
      {children}
    </span>
  );
}
