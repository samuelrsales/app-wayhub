import React from 'react';
import { Badge } from '../ui/Badge';
import { Card } from '../ui/Card';
import { StockThermometer } from './StockThermometer';
import type { BloodType, StockStatus } from '../../types/domain';

export interface BloodStockCardProps {
  bloodType: BloodType;
  status: StockStatus;
  isUserType?: boolean;
  onClick?: () => void;
}

const statusBadgeVariant: Record<StockStatus, 'critical' | 'warning' | 'success' | 'info' | 'neutral'> = {
  critical: 'critical',
  low: 'warning',
  stable: 'success',
  full: 'info',
};

const statusLabel: Record<StockStatus, string> = {
  critical: 'Crítico',
  low: 'Baixo',
  stable: 'Estável',
  full: 'Completo',
};

export const BloodStockCard: React.FC<BloodStockCardProps> = ({
  bloodType,
  status,
  isUserType = false,
  onClick,
}) => {
  return (
    <Card
      variant={onClick ? 'clickable' : 'default'}
      onClick={onClick}
      className={isUserType ? 'ring-2 ring-primary' : ''}
    >
      {isUserType && (
        <p className="text-xs text-primary font-semibold mb-1">Meu tipo ♥</p>
      )}
      <div className="flex items-center justify-between mb-3">
        <span className="text-xl font-bold text-text-default">{bloodType}</span>
        <Badge variant={statusBadgeVariant[status]} size="sm">
          {statusLabel[status]}
        </Badge>
      </div>
      <StockThermometer status={status} size="sm" showLabel />
    </Card>
  );
};
