import { Receipt } from 'lucide-react';
import type { ReactNode } from 'react';

interface EmptyStateProps {
  icon?: ReactNode;
  title: string;
  description?: string;
  action?: ReactNode;
}

export function EmptyState({ icon, title, description, action }: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center py-16 px-4">
      <div className="w-16 h-16 rounded-[20px] bg-primary-light dark:bg-primary/20 flex items-center justify-center mb-4">
        {icon ?? <Receipt className="w-8 h-8 text-primary" />}
      </div>
      <h3 className="text-lg font-semibold text-text dark:text-white mb-1">{title}</h3>
      {description && (
        <p className="text-sm text-text-muted max-w-xs text-center">{description}</p>
      )}
      {action && <div className="mt-4">{action}</div>}
    </div>
  );
}
