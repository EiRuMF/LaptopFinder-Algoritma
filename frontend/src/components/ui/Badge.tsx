import type { ReactNode } from 'react';

export type Tone = 'mint' | 'peach' | 'coral' | 'lavender' | 'teal';

const tones: Record<Tone, string> = {
  mint: 'bg-mint-soft text-mint-ink dark:bg-mint/15 dark:text-mint',
  peach: 'bg-peach-soft text-peach-ink dark:bg-peach/15 dark:text-peach',
  coral: 'bg-coral-soft text-coral-ink dark:bg-coral/15 dark:text-coral',
  lavender: 'bg-lavender-soft text-primary-deep dark:bg-lavender/15 dark:text-lavender',
  teal: 'bg-teal-soft text-teal-ink dark:bg-teal/15 dark:text-teal',
};

export default function Badge({ tone = 'lavender', children, icon }: { tone?: Tone; children: ReactNode; icon?: ReactNode }) {
  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold ${tones[tone]}`}>
      {icon}
      {children}
    </span>
  );
}
