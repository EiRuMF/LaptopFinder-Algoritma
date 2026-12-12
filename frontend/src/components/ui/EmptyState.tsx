import type { ReactNode } from 'react';

interface Props {
  illustration: ReactNode;
  title: string;
  description: string;
  action?: ReactNode;
}

export default function EmptyState({ illustration, title, description, action }: Props) {
  return (
    <div className="card flex flex-col items-center px-6 py-10 text-center">
      <div className="w-44">{illustration}</div>
      <h3 className="mt-3 text-lg font-bold">{title}</h3>
      <p className="muted mt-1 max-w-sm text-sm">{description}</p>
      {action && <div className="mt-5">{action}</div>}
    </div>
  );
}
