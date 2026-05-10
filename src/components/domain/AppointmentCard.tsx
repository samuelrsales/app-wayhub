import React from 'react';
import { Card } from '../ui/Card';
import { Badge } from '../ui/Badge';
import type { Appointment } from '../../types/domain';

export interface AppointmentCardProps {
  appointment: Appointment;
  hemocenterName?: string;
  onClick?: () => void;
}

export const AppointmentCard: React.FC<AppointmentCardProps> = ({
  appointment,
  hemocenterName = 'Hemocentro',
  onClick,
}) => {
  const date = new Date(appointment.date);
  const formattedDate = date.toLocaleDateString('pt-BR', {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
  });

  const statusLabel = {
    scheduled: 'Agendado',
    completed: 'Realizado',
    cancelled: 'Cancelado',
  }[appointment.status];

  const statusColor = {
    scheduled: 'info',
    completed: 'success',
    cancelled: 'warning',
  }[appointment.status] as 'critical' | 'warning' | 'success' | 'info' | 'neutral';

  return (
    <Card variant="clickable" onClick={onClick}>
      <div className="flex justify-between items-start mb-2">
        <div>
          <h3 className="h3 font-bold text-text-default">{hemocenterName}</h3>
          <p className="text-sm text-text-secondary">
            {formattedDate} às {appointment.time}
          </p>
        </div>
        <Badge variant={statusColor} size="sm">
          {statusLabel}
        </Badge>
      </div>
      <p className="text-xs text-text-muted mt-2">ID: {appointment.id}</p>
    </Card>
  );
};
