import React from 'react';
import { Card } from '../ui/Card';
import { Badge } from '../ui/Badge';
import type { Hemocenter } from '../../types/domain';

export interface HemocenterCardProps {
  hemocenter: Hemocenter;
  onClick?: () => void;
  showStock?: boolean;
}

export const HemocenterCard: React.FC<HemocenterCardProps> = ({
  hemocenter,
  onClick,
  showStock = true,
}) => {
  const criticalStocks = Object.entries(hemocenter.stock).filter(
    ([_, status]) => status === 'critical'
  );

  return (
    <Card variant="clickable" onClick={onClick}>
      <div className="flex justify-between items-start mb-2">
        <div className="flex-1">
          <h3 className="h3 font-bold text-text-default">{hemocenter.name}</h3>
          <p className="text-sm text-text-secondary">{hemocenter.city}</p>
        </div>
        {hemocenter.distanceKm < 5 && (
          <Badge variant="info" size="sm">
            Perto
          </Badge>
        )}
      </div>

      <p className="text-xs text-text-muted mb-2">
        📍 {hemocenter.address}
      </p>
      <p className="text-xs text-text-muted mb-2">
        🕐 {hemocenter.openingHours}
      </p>
      <p className="text-xs text-text-muted mb-3">
        📞 {hemocenter.phone}
      </p>

      {showStock && criticalStocks.length > 0 && (
        <Badge variant="critical" size="sm">
          {criticalStocks.length} tipo(s) crítico(s)
        </Badge>
      )}

      <p className="text-xs text-text-muted mt-2">
        {hemocenter.availableSlots.filter((s) => s.available).length} horários disponíveis
      </p>
    </Card>
  );
};
