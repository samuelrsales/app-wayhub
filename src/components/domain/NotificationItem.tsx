import React from 'react';
import { CalendarDays, CircleCheckBig, Droplets, HeartPulse } from 'lucide-react';
import { Card } from '../ui/Card';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';
import type { AppNotification } from '../../types/domain';
import { formatDate } from '../../utils/date';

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
      className={notification.read ? '' : 'bg-primary-soft/40'}
    >
      <div className="flex gap-3">
        <div className="text-primary">{typeLabel}</div>
        <div className="flex-1">
          <div className="flex items-start justify-between gap-3">
            <h4 className="font-bold text-text-default">{notification.title}</h4>
            {!notification.read && (
              <Badge variant="info" size="sm">
                Não lida
              </Badge>
            )}
          </div>
          <p className="mt-1 text-sm text-text-secondary">{notification.message}</p>
          <div className="mt-3 flex items-center justify-between gap-3">
            <p className="text-xs text-text-muted">{formatDate(notification.createdAt)}</p>
            {!notification.read && onMarkAsRead && (
              <Button
                variant="ghost"
                size="sm"
                fullWidth={false}
                onClick={(event) => {
                  event.stopPropagation();
                  onMarkAsRead(notification.id);
                }}
              >
                Marcar como lida
              </Button>
            )}
          </div>
        </div>
      </div>
    </Card>
  );
};
