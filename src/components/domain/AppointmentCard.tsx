import React from 'react';
import { CalendarDays, Clock3, MapPin } from 'lucide-react';
import { Card } from '../ui/Card';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';
import type { Appointment } from '../../types/domain';
import { formatDate, formatRelativeDate, isFutureAppointment } from '../../utils/date';

export interface AppointmentCardProps {
  appointment: Appointment;
  hemocenterName?: string;
  hemocenterAddress?: string;
  onClick?: () => void;
  onCancel?: () => void;
}

const STATUS_META = {
  scheduled: {
    label: 'Agendado',
    variant: 'info',
  },
  completed: {
    label: 'Realizado',
    variant: 'success',
  },
  cancelled: {
    label: 'Cancelado',
    variant: 'warning',
  },
} as const;

export const AppointmentCard: React.FC<AppointmentCardProps> = ({
  appointment,
  hemocenterName = 'Hemocentro',
  hemocenterAddress,
  onClick,
  onCancel,
}) => {
  const statusMeta = STATUS_META[appointment.status];
  const canCancel =
    appointment.status === 'scheduled' && isFutureAppointment(appointment.date, appointment.time);

  return (
    <Card variant={onClick ? 'clickable' : 'default'} onClick={onClick} className="space-y-4">
      <div className="flex items-start justify-between gap-3">
        <div>
          <h3 className="h3 font-bold text-text-default">{hemocenterName}</h3>
          <p className="mt-1 text-sm text-text-secondary">{formatRelativeDate(appointment.date)}</p>
        </div>
        <Badge variant={statusMeta.variant} size="sm">
          {statusMeta.label}
        </Badge>
      </div>

      <div className="space-y-2 text-sm text-text-secondary">
        <div className="flex items-start gap-2">
          <CalendarDays className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
          <span>{formatDate(appointment.date)}</span>
        </div>
        <div className="flex items-start gap-2">
          <Clock3 className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
          <span>{appointment.time}</span>
        </div>
        <div className="flex items-start gap-2">
          <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
          <span>{hemocenterAddress || hemocenterName}</span>
        </div>
      </div>

      {canCancel && onCancel && (
        <Button
          variant="outline"
          size="sm"
          onClick={(event) => {
            event.stopPropagation();
            onCancel();
          }}
          fullWidth={false}
        >
          Cancelar agendamento
        </Button>
      )}
    </Card>
  );
};
