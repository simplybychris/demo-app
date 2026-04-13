import * as icons from 'lucide-react';
import type { Category } from '../../types';

interface CategoryBadgeProps {
  category: Category;
  size?: 'sm' | 'md';
  showLabel?: boolean;
}

function getIcon(iconName: string) {
  const name = iconName
    .split('-')
    .map((s) => s.charAt(0).toUpperCase() + s.slice(1))
    .join('') as keyof typeof icons;
  return (icons[name] as icons.LucideIcon) ?? icons.Package;
}

export function CategoryBadge({ category, size = 'md', showLabel = false }: CategoryBadgeProps) {
  const Icon = getIcon(category.icon);
  const iconSize = size === 'sm' ? 14 : 18;
  const boxSize = size === 'sm' ? 'w-7 h-7' : 'w-10 h-10';

  return (
    <div className="flex items-center gap-2">
      <div
        className={`${boxSize} rounded-[20px] flex items-center justify-center shrink-0`}
        style={{ backgroundColor: category.colorLight }}
      >
        <Icon size={iconSize} style={{ color: category.color }} />
      </div>
      {showLabel && (
        <span className="text-sm font-medium text-text dark:text-white">
          {category.name}
        </span>
      )}
    </div>
  );
}
