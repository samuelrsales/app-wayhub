import React from 'react';
import type { StockStatus } from '../../types/domain';

export interface StockThermometerProps {
  status: StockStatus;
  size?: 'sm' | 'md';
  showLabel?: boolean;
}

const statusConfig: Record<StockStatus, { percentage: number; colorClass: string }> = {
  critical: { percentage: 15, colorClass: 'bg-error' },
  low: { percentage: 40, colorClass: 'bg-warning' },
  stable: { percentage: 70, colorClass: 'bg-success' },
  full: { percentage: 95, colorClass: 'bg-info' },
};

export const StockThermometer: React.FC<StockThermometerProps> = ({
  status,
  size = 'md',
  showLabel = false,
}) => {
  const config = statusConfig[status];
  const heightClass = size === 'sm' ? 'h-2' : 'h-3';

  return (
    <div className="w-full">
      <div className={`w-full bg-background rounded-full ${heightClass} overflow-hidden`}>
        <div
          className={`${config.colorClass} h-full rounded-full transition-all duration-500`}
          style={{ width: `${config.percentage}%` }}
          role="progressbar"
          aria-valuenow={config.percentage}
          aria-valuemin={0}
          aria-valuemax={100}
        />
      </div>
      {showLabel && (
        <p className="text-xs text-text-muted mt-1">{config.percentage}% do estoque</p>
      )}
    </div>
  );
};
