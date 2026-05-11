import React from 'react';
import { CalendarDays, CircleCheckBig, Droplets, HeartPulse } from 'lucide-react';
import { Card } from '../ui/Card';
import { Badge } from '../ui/Badge';
import type { AppNotification } from '../../types/domain';

export interface NotificationItemProps {
  notification: AppNotification;
  onMarkAsRead?: (id: string) => void;
  onClick?: () => void;
}

export const NotificationItem: React.FC<NotificationItemProps> = ({
  notification,
  onMarkAsRead,
  onClick,
}) => {
  const typeLabel = {
    stock: <Droplets className="h-5 w-5" strokeWidth={2.25} aria-hidden="true" />,
    appointment: <CalendarDays className="h-5 w-5" strokeWidth={2.25} aria-hidden="true" />,
    eligibility: <CircleCheckBig className="h-5 w-5" strokeWidth={2.25} aria-hidden="true" />,
    impact: <HeartPulse className="h-5 w-5" strokeWidth={2.25} aria-hidden="true" />,
  }[notification.type];

  const handleClick = () => {
    if (!notification.read && onMarkAsRead) {
      onMarkAsRead(notification.id);
    }
    onClick?.();
  };

  return (
    <Card
      variant={notification.read ? 'default' : 'highlight'}
      onClick={handleClick}
      className={notification.read ? '' : 'opacity-80'}
    >
      <div className="flex gap-3">
        <div className="text-primary">{typeLabel}</div>
        <div className="flex-1">
          <h4 className="font-bold text-text-default">{notification.title}</h4>
          <p className="text-sm text-text-secondary mt-1">{notification.message}</p>
          <p className="text-xs text-text-muted mt-2">
            {new Date(notification.createdAt).toLocaleDateString('pt-BR')}
          </p>
        </div>
        {!notification.read && (
          <Badge variant="info" size="sm">
            Novo
          </Badge>
        )}
      </div>
    </Card>
  );
};
