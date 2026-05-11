import React from 'react';
import { CalendarDays, Clock3 } from 'lucide-react';
import { Card } from '../ui/Card';
import type { AppointmentSlot } from '../../types/domain';
import { formatLongDate } from '../../utils/date';

export interface AppointmentSlotPickerProps {
  slots: AppointmentSlot[];
  selectedDate?: string;
  selectedSlotId?: string;
  onSelectDate: (date: string) => void;
  onSelectSlot: (slotId: string) => void;
}

export const AppointmentSlotPicker: React.FC<AppointmentSlotPickerProps> = ({
  slots,
  selectedDate,
  selectedSlotId,
  onSelectDate,
  onSelectSlot,
}) => {
  const availableSlots = slots.filter((slot) => slot.available);
  const dates = Array.from(new Set(availableSlots.map((slot) => slot.date)));
  const activeDate = selectedDate ?? dates[0];
  const slotsForDate = availableSlots.filter((slot) => slot.date === activeDate);

  return (
    <div className="space-y-5">
      <div>
        <div className="mb-3 flex items-center gap-2">
          <CalendarDays className="h-4 w-4 text-primary" aria-hidden="true" />
          <h3 className="text-sm font-bold text-text-default">Escolha uma data</h3>
        </div>
        <div className="flex gap-3 overflow-x-auto pb-1">
          {dates.map((date) => {
            const isSelected = date === activeDate;
            return (
              <button
                key={date}
                type="button"
                onClick={() => onSelectDate(date)}
                className={`min-w-[138px] rounded-card border px-4 py-3 text-left transition-all ${
                  isSelected
                    ? 'border-primary bg-primary text-white shadow-soft'
                    : 'border-border bg-surface text-text-default'
                }`}
              >
                <p className={`text-xs ${isSelected ? 'text-white/80' : 'text-text-muted'}`}>Data</p>
                <p className="mt-1 text-sm font-semibold capitalize">
                  {formatLongDate(date)}
                </p>
              </button>
            );
          })}
        </div>
      </div>

      <div>
        <div className="mb-3 flex items-center gap-2">
          <Clock3 className="h-4 w-4 text-primary" aria-hidden="true" />
          <h3 className="text-sm font-bold text-text-default">Escolha um horário</h3>
        </div>

        {slotsForDate.length > 0 ? (
          <div className="grid grid-cols-2 gap-3">
            {slotsForDate.map((slot) => {
              const isSelected = slot.id === selectedSlotId;
              return (
                <button
                  key={slot.id}
                  type="button"
                  onClick={() => onSelectSlot(slot.id)}
                  className={`rounded-card border px-4 py-4 text-center transition-all ${
                    isSelected
                      ? 'border-primary bg-primary-soft text-primary'
                      : 'border-border bg-surface text-text-default'
                  }`}
                >
                  <p className="text-lg font-bold">{slot.time}</p>
                  <p className="mt-1 text-xs text-text-muted">Atendimento previsto</p>
                </button>
              );
            })}
          </div>
        ) : (
          <Card variant="default">
            <p className="text-sm text-text-secondary">
              Nenhum horário disponível para a data selecionada.
            </p>
          </Card>
        )}
      </div>
    </div>
  );
};
