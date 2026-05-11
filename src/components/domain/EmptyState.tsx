import React from 'react';
import { Search } from 'lucide-react';
import { Button } from '../ui/Button';

export interface EmptyStateProps {
  icon?: React.ReactNode;
  title: string;
  description?: string;
  actionLabel?: string;
  onAction?: () => void;
}

export const EmptyState: React.FC<EmptyStateProps> = ({
  icon = <Search className="h-12 w-12" strokeWidth={2} aria-hidden="true" />,
  title,
  description,
  actionLabel,
  onAction,
}) => {
  return (
    <div className="flex flex-col items-center justify-center py-12 px-6 text-center">
      <span className="mb-4 text-primary" role="img" aria-hidden="true">
        {icon}
      </span>
      <h3 className="text-lg font-bold text-text-default mb-2">{title}</h3>
      {description && (
        <p className="text-sm text-text-secondary mb-6 max-w-xs">{description}</p>
      )}
      {actionLabel && onAction && (
        <Button variant="outline" size="sm" onClick={onAction} fullWidth={false}>
          {actionLabel}
        </Button>
      )}
    </div>
  );
};
