import React, { useEffect } from 'react';

export interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
  children: React.ReactNode;
  actions?: {
    label: string;
    onClick: () => void;
    variant?: 'primary' | 'secondary' | 'outline';
  }[];
  size?: 'sm' | 'md' | 'lg';
}

export const Modal: React.FC<ModalProps> = ({
  isOpen,
  onClose,
  title,
  children,
  actions,
  size = 'md',
}) => {
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  if (!isOpen) return null;

  const sizeClass = {
    sm: 'max-w-xs',
    md: 'max-w-sm',
    lg: 'max-w-md',
  }[size];

  return (
    <div className="fixed inset-0 bg-black/40 flex items-end z-50 animate-fade-in">
      <div
        className={`w-full bg-surface rounded-t-3xl p-6 animate-slide-up ${sizeClass}`}
        role="dialog"
        aria-modal="true"
      >
        {title && (
          <div className="flex items-center justify-between mb-4">
            <h2 className="h2 font-bold text-text-default">{title}</h2>
            <button
              onClick={onClose}
              className="p-2 hover:bg-background rounded-lg"
              aria-label="Fechar modal"
            >
              ✕
            </button>
          </div>
        )}

        <div className="mb-6">{children}</div>

        {actions && (
          <div className="flex gap-3 flex-col">
            {actions.map((action, idx) => (
              <button
                key={idx}
                onClick={() => {
                  action.onClick();
                  onClose();
                }}
                className={`h-12 rounded-button font-bold transition-all ${
                  action.variant === 'outline'
                    ? 'bg-transparent border-2 border-primary text-primary'
                    : action.variant === 'secondary'
                      ? 'bg-accent text-white'
                      : 'bg-primary text-white'
                }`}
              >
                {action.label}
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
