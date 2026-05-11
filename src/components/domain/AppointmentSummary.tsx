import React from 'react';
import { CalendarDays, Clock3, MapPin } from 'lucide-react';
import { Card } from '../ui/Card';
import type { Hemocenter } from '../../types/domain';
import { formatDate, formatLongDate } from '../../utils/date';

export interface AppointmentSummaryProps {
  hemocenter: Hemocenter;
  date: string;
  time: string;
  title?: string;
}

export const AppointmentSummary: React.FC<AppointmentSummaryProps> = ({
  hemocenter,
  date,
  time,
  title = 'Resumo do agendamento',
}) => {
  return (
    <Card variant="highlight" className="space-y-4">
      <div>
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-text-muted">{title}</p>
        <h3 className="mt-1 h3 font-bold text-text-default">{hemocenter.name}</h3>
        <p className="text-sm text-text-secondary">{hemocenter.city}</p>
      </div>

      <div className="space-y-3">
        <div className="flex items-start gap-3">
          <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
          <div>
            <p className="text-sm font-semibold text-text-default">Local</p>
            <p className="text-sm text-text-secondary">{hemocenter.address}</p>
          </div>
        </div>
        <div className="flex items-start gap-3">
          <CalendarDays className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
          <div>
            <p className="text-sm font-semibold text-text-default">Data</p>
            <p className="text-sm capitalize text-text-secondary">{formatLongDate(date)}</p>
            <p className="text-xs text-text-muted">{formatDate(date)}</p>
          </div>
        </div>
        <div className="flex items-start gap-3">
          <Clock3 className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
          <div>
            <p className="text-sm font-semibold text-text-default">Horário</p>
            <p className="text-sm text-text-secondary">{time}</p>
          </div>
        </div>
      </div>
    </Card>
  );
};
