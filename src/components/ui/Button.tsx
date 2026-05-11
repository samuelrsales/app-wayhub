import React from 'react';
import { Loader2 } from 'lucide-react';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'success';
  size?: 'sm' | 'md' | 'lg';
  isLoading?: boolean;
  fullWidth?: boolean;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      variant = 'primary',
      size = 'md',
      isLoading = false,
      fullWidth = true,
      disabled,
      children,
      className = '',
      ...props
    },
    ref
    ) => {
    const baseClass =
      'flex min-h-12 items-center justify-center font-bold rounded-button transition-all duration-200 active:scale-[0.99] focus-visible:outline-none focus-visible:ring-4 disabled:opacity-50 disabled:cursor-not-allowed';

    const variantClass = {
      primary: 'bg-primary text-white focus-visible:ring-primary/20 active:bg-primary-dark',
      secondary: 'bg-accent text-white focus-visible:ring-accent/20 active:opacity-85',
      outline:
        'border-2 border-primary bg-transparent text-primary focus-visible:ring-primary/15 active:bg-primary-soft',
      ghost: 'bg-transparent text-primary focus-visible:ring-primary/15 active:bg-primary-soft',
      success: 'bg-success text-white focus-visible:ring-success/20 active:opacity-90',
    }[variant];

    const sizeClass = {
      sm: 'h-10 px-4 text-sm font-semibold',
      md: 'h-14 px-6 text-base font-bold',
      lg: 'h-15 px-8 text-lg font-bold',
    }[size];

    return (
      <button
        ref={ref}
        disabled={disabled || isLoading}
        aria-busy={isLoading}
        className={`${baseClass} ${variantClass} ${sizeClass} ${fullWidth ? 'w-full' : ''} ${className}`}
        {...props}
      >
        {isLoading ? <Loader2 className="h-5 w-5 animate-spin" aria-hidden="true" /> : children}
      </button>
    );
  }
);

Button.displayName = 'Button';
