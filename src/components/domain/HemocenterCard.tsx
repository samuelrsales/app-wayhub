import React from 'react';
import { Clock3, MapPin, Phone } from 'lucide-react';
import { Card } from '../ui/Card';
import { Badge } from '../ui/Badge';
import type { Hemocenter } from '../../types/domain';
import { formatDistance } from '../../utils/distance';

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
    ([, status]) => status === 'critical'
  );

  return (
    <Card variant="clickable" onClick={onClick}>
      <div className="flex justify-between items-start mb-2">
        <div className="flex-1">
          <h3 className="h3 font-bold text-text-default">{hemocenter.name}</h3>
          <p className="text-sm text-text-secondary">
            {hemocenter.city} • {formatDistance(hemocenter.distanceKm)} de você
          </p>
        </div>
        {hemocenter.distanceKm < 5 && (
          <Badge variant="info" size="sm">
            Perto
          </Badge>
        )}
      </div>

      <p className="text-xs text-text-muted mb-2 flex items-start gap-2">
        <MapPin className="h-3.5 w-3.5 shrink-0 mt-0.5 text-primary" aria-hidden="true" />
        <span>{hemocenter.address}</span>
      </p>
      <p className="text-xs text-text-muted mb-2 flex items-start gap-2">
        <Clock3 className="h-3.5 w-3.5 shrink-0 mt-0.5 text-primary" aria-hidden="true" />
        <span>{hemocenter.openingHours}</span>
      </p>
      <p className="text-xs text-text-muted mb-3 flex items-start gap-2">
        <Phone className="h-3.5 w-3.5 shrink-0 mt-0.5 text-primary" aria-hidden="true" />
        <span>{hemocenter.phone}</span>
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
