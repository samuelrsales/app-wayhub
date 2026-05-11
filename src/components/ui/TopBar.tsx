import React from 'react';
import { ChevronLeft } from 'lucide-react';

export interface TopBarProps {
  title?: string;
  titleElement?: React.ReactNode;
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
  titleElement,
  onBack,
  rightAction,
  showBackButton = true,
}) => {
  return (
    <div className="sticky top-0 z-50 safe-area-top w-full max-w-[420px] mx-auto bg-surface border-b border-border">
      <div className="flex h-14 w-full items-center justify-between px-4">
        <div className="flex items-center gap-3">
          {showBackButton && onBack && (
            <button
              onClick={onBack}
              className="rounded-full p-2 transition-colors active:bg-background focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-primary/15"
              aria-label="Voltar"
            >
              <ChevronLeft size={22} strokeWidth={2.4} aria-hidden="true" />
            </button>
          )}
          {titleElement ?? (title && <h1 className="h3 font-bold text-text-default">{title}</h1>)}
        </div>

        {rightAction && (
          <button
            onClick={rightAction.onClick}
            className="rounded-full p-2 transition-colors active:bg-background focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-primary/15"
            aria-label={rightAction.label}
          >
            {rightAction.icon || rightAction.label}
          </button>
        )}
      </div>
    </div>
  );
};
