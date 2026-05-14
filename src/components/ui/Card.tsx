import React from 'react';

export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: 'default' | 'clickable' | 'highlight';
  onClick?: () => void;
}

export const Card = React.forwardRef<HTMLDivElement, CardProps>(
  ({ variant = 'default', onClick, className = '', children, ...props }, ref) => {
    const baseClass = 'bg-surface rounded-card border border-border p-4 shadow-soft';
    const isInteractive = variant === 'clickable' || Boolean(onClick);

    const variantClass = {
      default: '',
      clickable: 'cursor-pointer active:scale-98 active:shadow-card transition-transform duration-200',
      highlight: 'border-2 border-primary shadow-card',
    }[variant];

    return (
      <div
        ref={ref}
        onClick={onClick}
        onKeyDown={(event) => {
          if (!isInteractive || !onClick) return;

          if (event.key === 'Enter' || event.key === ' ') {
            event.preventDefault();
            onClick();
          }
        }}
        role={isInteractive ? 'button' : undefined}
        tabIndex={isInteractive ? 0 : undefined}
        className={`${baseClass} ${variantClass} ${className}`}
        {...props}
      >
        {children}
      </div>
    );
  }
);

Card.displayName = 'Card';
