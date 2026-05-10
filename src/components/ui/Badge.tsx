import React from 'react';

export interface BadgeProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: 'critical' | 'warning' | 'success' | 'info' | 'neutral';
  size?: 'sm' | 'md';
}

export const Badge = React.forwardRef<HTMLDivElement, BadgeProps>(
  ({ variant = 'neutral', size = 'md', className = '', children, ...props }, ref) => {
    const baseClass = 'inline-flex items-center justify-center font-semibold rounded-full';

    const variantColorClass = {
      critical: 'bg-error text-white',
      warning: 'bg-warning text-white',
      success: 'bg-success text-white',
      info: 'bg-info text-white',
      neutral: 'bg-text-muted/20 text-text-default',
    }[variant];

    const sizeClass = {
      sm: 'px-2 py-1 text-xs',
      md: 'px-3 py-1.5 text-sm',
    }[size];

    return (
      <div
        ref={ref}
        className={`${baseClass} ${variantColorClass} ${sizeClass} ${className}`}
        {...props}
      >
        {children}
      </div>
    );
  }
);

Badge.displayName = 'Badge';
