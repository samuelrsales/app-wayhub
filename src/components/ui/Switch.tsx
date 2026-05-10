import React from 'react';

export interface SegmentedControlProps {
  options: { value: string; label: string }[];
  value: string;
  onChange: (value: string) => void;
  variant?: 'primary' | 'secondary';
  fullWidth?: boolean;
}

export const SegmentedControl = React.forwardRef<HTMLDivElement, SegmentedControlProps>(
  (
    { options, value, onChange, variant = 'primary', fullWidth = true },
    ref
  ) => {
    const activeColor = variant === 'primary' ? 'bg-primary' : 'bg-accent';

    return (
      <div
        ref={ref}
        className={`flex gap-2 p-1 bg-background rounded-button ${fullWidth ? 'w-full' : ''}`}
      >
        {options.map((option) => (
          <button
            key={option.value}
            onClick={() => onChange(option.value)}
            className={`flex-1 py-2 px-4 rounded-button font-semibold transition-all text-sm ${
              value === option.value
                ? `${activeColor} text-white`
                : 'bg-transparent text-text-secondary'
            }`}
          >
            {option.label}
          </button>
        ))}
      </div>
    );
  }
);

SegmentedControl.displayName = 'SegmentedControl';
