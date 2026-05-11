import React from 'react';
import { ChevronLeft } from 'lucide-react';

export interface TopBarProps {
  title?: string;
  onBack?: () => void;
  rightAction?: {
    icon?: React.ReactNode;
    label?: string;
    onClick: () => void;
  };
  showBackButton?: boolean;
}

export const TopBar: React.FC<TopBarProps> = ({
  title,
  onBack,
  rightAction,
  showBackButton = true,
}) => {
  return (
    <div className="bg-surface border-b border-border sticky top-0 z-50 safe-area-top">
      <div className="container max-w-none flex items-center justify-between h-14 px-4">
        <div className="flex items-center gap-3">
          {showBackButton && onBack && (
            <button
              onClick={onBack}
              className="p-2 hover:bg-background rounded-full transition-colors"
              aria-label="Voltar"
            >
              <ChevronLeft size={22} strokeWidth={2.4} aria-hidden="true" />
            </button>
          )}
          {title && <h1 className="h3 font-bold text-text-default">{title}</h1>}
        </div>

        {rightAction && (
          <button
            onClick={rightAction.onClick}
            className="p-2 hover:bg-background rounded-full transition-colors"
            aria-label={rightAction.label}
          >
            {rightAction.icon || rightAction.label}
          </button>
        )}
      </div>
    </div>
  );
};
