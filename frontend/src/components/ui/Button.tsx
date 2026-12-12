import { Loader2 } from 'lucide-react';
import type { ButtonHTMLAttributes, ReactNode } from 'react';

interface Props extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary';
  loading?: boolean;
  icon?: ReactNode;
}

export default function Button({ variant = 'primary', loading, icon, children, className = '', disabled, ...rest }: Props) {
  const base =
    'inline-flex h-12 items-center justify-center gap-2 rounded-xl px-6 text-sm font-semibold transition duration-200 disabled:cursor-not-allowed disabled:opacity-60';
  const styles =
    variant === 'primary'
      ? 'bg-gradient-to-r from-primary to-[#9AA0FF] text-white shadow-[0_6px_18px_rgba(124,131,253,0.35)] hover:from-primary-hover hover:to-primary'
      : 'border border-lavender bg-transparent text-primary-deep hover:bg-primary-soft dark:text-lavender dark:hover:bg-white/5';
  return (
    <button className={`${base} ${styles} ${className}`} disabled={disabled || loading} {...rest}>
      {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : icon}
      {children}
    </button>
  );
}
