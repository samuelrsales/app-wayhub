import React from 'react';
import { Droplets, Heart } from 'lucide-react';

export interface ImpactSummaryProps {
  donationsCount: number;
  livesHelped?: number;
}

export const ImpactSummary: React.FC<ImpactSummaryProps> = ({
  donationsCount,
  livesHelped = donationsCount * 4,
}) => {
  return (
    <div className="rounded-card border border-border bg-surface shadow-card p-5">
      <p className="text-[11px] font-semibold uppercase tracking-widest text-text-muted mb-4">
        Seu impacto até agora
      </p>
      <div className="grid grid-cols-2 gap-3">
        <div className="rounded-2xl bg-primary-soft p-4 flex flex-col gap-1.5">
          <Droplets className="h-4 w-4 text-primary" aria-hidden="true" />
          <p className="text-4xl font-extrabold text-text-default leading-none">{donationsCount}</p>
          <p className="text-xs text-text-secondary">doações realizadas</p>
        </div>
        <div className="rounded-2xl p-4 flex flex-col gap-1.5" style={{ background: 'color-mix(in srgb, #52C41A 12%, transparent)' }}>
          <Heart className="h-4 w-4 text-success" aria-hidden="true" />
          <p className="text-4xl font-extrabold text-text-default leading-none">{livesHelped}</p>
          <p className="text-xs text-text-secondary">vidas salvas</p>
        </div>
      </div>
    </div>
  );
};
