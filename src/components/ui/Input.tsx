import React from 'react';
import { TriangleAlert } from 'lucide-react';

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  helperText?: string;
  state?: 'default' | 'typing' | 'filled' | 'error';
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  (
    {
      label,
      error,
      helperText,
      state = 'default',
      className = '',
      disabled,
      value,
      onChange,
      ...props
    },
    ref
  ) => {
    const isError = error || state === 'error';

    const baseClass =
      'input w-full px-4 h-14 rounded-button border transition-all duration-200 font-sans text-base placeholder:text-text-muted';

    const stateClass = isError
      ? 'border-error focus:border-error focus:ring-2 focus:ring-error/20'
      : 'border-border focus:border-primary focus:ring-2 focus:ring-primary/20';

    const disabledClass = disabled ? 'bg-background text-text-disabled cursor-not-allowed' : 'bg-surface';

    return (
      <div className="w-full">
        {label && (
          <label className="block text-sm font-semibold text-text-default mb-2">{label}</label>
        )}
        <input
          ref={ref}
          disabled={disabled}
          value={value}
          onChange={onChange}
          className={`${baseClass} ${stateClass} ${disabledClass} ${className}`}
          {...props}
        />
        {isError && error && (
          <p className="text-xs text-error mt-1 flex items-center gap-1">
            <TriangleAlert className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            {error}
          </p>
        )}
        {!isError && helperText && (
          <p className="text-xs text-text-muted mt-1">{helperText}</p>
        )}
      </div>
    );
  }
);

Input.displayName = 'Input';
