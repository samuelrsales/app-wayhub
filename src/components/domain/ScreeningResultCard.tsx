import React from 'react';
import { BadgeCheck, CalendarClock, CircleAlert } from 'lucide-react';
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';
import type { ScreeningResult } from '../../types/domain';

export interface ScreeningResultCardProps {
  result: ScreeningResult;
  onPrimaryAction: () => void;
  primaryLabel: string;
  onSecondaryAction?: () => void;
  secondaryLabel?: string;
}

export const ScreeningResultCard: React.FC<ScreeningResultCardProps> = ({
  result,
  onPrimaryAction,
  primaryLabel,
  onSecondaryAction,
  secondaryLabel,
}) => {
  const isEligible = result.eligible;

  return (
    <Card
      variant={isEligible ? 'highlight' : 'default'}
      className={isEligible ? 'border-success bg-surface' : 'border border-error/20 bg-primary-soft'}
    >
      <div className="space-y-5">
        <div className="inline-flex h-14 w-14 items-center justify-center rounded-full bg-surface shadow-soft">
          {isEligible ? (
            <BadgeCheck className="h-7 w-7 text-success" aria-hidden="true" />
          ) : (
            <CircleAlert className="h-7 w-7 text-error" aria-hidden="true" />
          )}
        </div>

        <div className="space-y-2">
          <h2 className={`h2 font-bold ${isEligible ? 'text-success' : 'text-error'}`}>
            {isEligible ? 'Você está apto para doar' : 'Você está temporariamente inapto'}
          </h2>
          <p className="text-sm text-text-secondary">
            {isEligible
              ? 'Sua pré-triagem foi concluída com sucesso. Agora você já pode escolher a melhor data e horário.'
              : result.reason}
          </p>
        </div>

        {!isEligible && result.guidance && (
          <div className="rounded-2xl bg-surface p-4">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-text-muted">
              Orientação
            </p>
            <p className="mt-2 text-sm text-text-default">{result.guidance}</p>
          </div>
        )}

        {!isEligible && result.retryAfterDays && (
          <div className="flex items-start gap-3 rounded-2xl bg-surface p-4">
            <CalendarClock className="mt-0.5 h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
            <div>
              <p className="text-sm font-semibold text-text-default">Nova tentativa sugerida</p>
              <p className="text-sm text-text-secondary">
                Tente novamente em aproximadamente {result.retryAfterDays} dia
                {result.retryAfterDays > 1 ? 's' : ''}.
              </p>
            </div>
          </div>
        )}

        <div className="space-y-3">
          <Button variant="primary" size="md" onClick={onPrimaryAction}>
            {primaryLabel}
          </Button>
          {onSecondaryAction && secondaryLabel && (
            <Button variant="outline" size="md" onClick={onSecondaryAction}>
              {secondaryLabel}
            </Button>
          )}
        </div>
      </div>
    </Card>
  );
};
