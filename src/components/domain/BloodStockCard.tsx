import React from 'react';
import { Badge } from '../ui/Badge';
import { Card } from '../ui/Card';
import type { BloodType, StockStatus } from '../../types/domain';

export interface BloodStockCardProps {
  bloodType: BloodType;
  status: StockStatus;
  percentage?: number;
}

export const BloodStockCard: React.FC<BloodStockCardProps> = ({
  bloodType,
  status,
  percentage = 0,
}) => {
  const statusColor = {
    critical: 'critical',
    low: 'warning',
    stable: 'success',
    full: 'success',
  }[status] as 'critical' | 'warning' | 'success' | 'info' | 'neutral';

  const statusLabel = {
    critical: 'Crítico',
    low: 'Baixo',
    stable: 'Estável',
    full: 'Completo',
  }[status];

  return (
    <Card variant="default">
      <div className="flex items-center justify-between mb-2">
        <span className="h3 font-bold text-text-default">{bloodType}</span>
        <Badge variant={statusColor} size="sm">
          {statusLabel}
        </Badge>
      </div>
      <div className="w-full bg-background rounded-full h-2 overflow-hidden mt-3">
        <div
          className={`h-full transition-all ${
            status === 'critical'
              ? 'bg-error'
              : status === 'low'
                ? 'bg-warning'
                : 'bg-success'
          }`}
          style={{ width: `${percentage}%` }}
        />
      </div>
      <p className="text-xs text-text-muted mt-2">{percentage}% de estoque</p>
    </Card>
  );
};
