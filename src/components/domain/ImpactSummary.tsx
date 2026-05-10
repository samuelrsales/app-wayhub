import React from 'react';
import { Card } from '../ui/Card';

export interface ImpactSummaryProps {
  donationsCount: number;
  livesHelped?: number;
}

export const ImpactSummary: React.FC<ImpactSummaryProps> = ({
  donationsCount,
  livesHelped = donationsCount * 4,
}) => {
  return (
    <Card variant="highlight">
      <div className="text-center">
        <p className="text-xs text-text-muted mb-4">Seu impacto até agora</p>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <p className="display text-primary font-bold">{donationsCount}</p>
            <p className="text-xs text-text-secondary">Doações realizadas</p>
          </div>
          <div>
            <p className="display text-primary font-bold">{livesHelped}</p>
            <p className="text-xs text-text-secondary">Vidas salvas</p>
          </div>
        </div>
      </div>
    </Card>
  );
};
