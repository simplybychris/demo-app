import type { ReactNode } from 'react';

interface CardProps {
  children: ReactNode;
  className?: string;
  hover?: boolean;
}

export function Card({ children, className = '', hover = false }: CardProps) {
  return (
    <div
      className={`bg-bg-card dark:bg-bg-dark-card rounded-[28px] shadow-card p-6
        ${hover ? 'transition-shadow hover:shadow-card-hover' : ''}
        ${className}`}
    >
      {children}
    </div>
  );
}
