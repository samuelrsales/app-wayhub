  import React from 'react';

export interface FilterChip {
  id: string;
  label: React.ReactNode;
}

export interface FilterChipsProps {
  chips: FilterChip[];
  selected: string[];
  onToggle: (id: string) => void;
  className?: string;
}

export const FilterChips: React.FC<FilterChipsProps> = ({
  chips,
  selected,
  onToggle,
  className = '',
}) => {
  return (
    <div
      className={`flex gap-2 overflow-x-auto pb-1 ${className}`}
      style={{ scrollbarWidth: 'none' }}
      role="group"
      aria-label="Filtros"
    >
      {chips.map((chip) => {
        const isSelected = selected.includes(chip.id);
        return (
          <button
            key={chip.id}
            onClick={() => onToggle(chip.id)}
            aria-pressed={isSelected}
            className={`flex-shrink-0 inline-flex items-center gap-1.5 px-4 py-2 rounded-button text-sm font-semibold transition-all duration-150 border min-h-[40px] ${
              isSelected
                ? 'bg-primary text-white border-primary'
                : 'bg-surface text-text-secondary border-border active:bg-primary-soft'
            }`}
          >
            {chip.label}
          </button>
        );
      })}
    </div>
  );
};
