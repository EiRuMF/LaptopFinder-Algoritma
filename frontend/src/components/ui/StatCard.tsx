import type { ReactNode } from 'react';

const toneBg = {
  lavender: 'bg-lavender-soft text-primary-deep dark:bg-lavender/15 dark:text-lavender',
  teal: 'bg-teal-soft text-teal-ink dark:bg-teal/15 dark:text-teal',
  peach: 'bg-peach-soft text-peach-ink dark:bg-peach/15 dark:text-peach',
  mint: 'bg-mint-soft text-mint-ink dark:bg-mint/15 dark:text-mint',
  coral: 'bg-coral-soft text-coral-ink dark:bg-coral/15 dark:text-coral',
};

interface Props {
  icon: ReactNode;
  label: string;
  tone?: keyof typeof toneBg;
  children: ReactNode;
}

export default function StatCard({ icon, label, tone = 'lavender', children }: Props) {
  return (
    <div className="card flex items-center gap-4 p-5">
      <div className={`grid h-12 w-12 shrink-0 place-items-center rounded-full ${toneBg[tone]}`}>{icon}</div>
      <div className="min-w-0">
        <p className="muted text-xs font-medium">{label}</p>
        <div className="mt-0.5 break-words text-xl font-bold leading-tight">{children}</div>
      </div>
    </div>
  );
}
