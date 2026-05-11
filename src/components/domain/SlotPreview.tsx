import React from 'react';
import type { AppointmentSlot } from '../../types/domain';

export interface SlotPreviewProps {
  slots: AppointmentSlot[];
  selectedSlotId?: string;
  onSelect?: (slot: AppointmentSlot) => void;
  disabled?: boolean;
}

const formatDate = (dateStr: string): string => {
  const [year, month, day] = dateStr.split('-').map(Number);
  const date = new Date(year, month - 1, day);
  return date.toLocaleDateString('pt-BR', {
    weekday: 'short',
    day: '2-digit',
    month: 'short',
  });
};

export const SlotPreview: React.FC<SlotPreviewProps> = ({
  slots,
  selectedSlotId,
  onSelect,
  disabled = false,
}) => {
  const availableSlots = slots.filter((s) => s.available);

  if (availableSlots.length === 0) {
    return (
      <p className="text-sm text-text-muted italic text-center py-4">
        Nenhum horário disponível no momento
      </p>
    );
  }

  const grouped: Record<string, AppointmentSlot[]> = {};
  availableSlots.forEach((slot) => {
    if (!grouped[slot.date]) grouped[slot.date] = [];
    grouped[slot.date].push(slot);
  });

  return (
    <div className="space-y-4">
      {Object.entries(grouped).map(([date, dateSlots]) => (
        <div key={date}>
          <p className="text-xs font-semibold text-text-muted mb-2 uppercase tracking-wide">
            {formatDate(date)}
          </p>
          <div className="flex flex-wrap gap-2">
            {dateSlots.map((slot) => {
              if (disabled) {
                return (
                  <span
                    key={slot.id}
                    className="px-3 py-1.5 rounded-lg text-sm text-text-secondary bg-background border border-border"
                  >
                    {slot.time}
                  </span>
                );
              }
              const isSelected = slot.id === selectedSlotId;
              return (
                <button
                  key={slot.id}
                  onClick={() => onSelect?.(slot)}
                  aria-pressed={isSelected}
                  className={`px-4 py-2 rounded-lg text-sm font-semibold border transition-all duration-150 min-h-[40px] ${
                    isSelected
                      ? 'bg-primary text-white border-primary'
                      : 'bg-surface text-text-default border-border active:bg-primary-soft'
                  }`}
                >
                  {slot.time}
                </button>
              );
            })}
          </div>
        </div>
      ))}
    </div>
  );
};
