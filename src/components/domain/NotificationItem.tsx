import React from 'react';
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
    stock: '🩸',
    appointment: '📅',
    eligibility: '✅',
    impact: '❤️',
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
        <div className="text-2xl">{typeLabel}</div>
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
