import React, { useMemo } from 'react';
import { CalendarDays, HeartPulse } from 'lucide-react';
import { Navigate, useNavigate } from 'react-router-dom';
import { MainLayout } from './MainLayout';
import { AppointmentCard } from '../../components/domain/AppointmentCard';
import { EmptyState } from '../../components/domain/EmptyState';
import { useAppState } from '../../hooks/useAppState';
import { mockHemocenters } from '../../data/mockHemocenters';
import { isFutureAppointment } from '../../utils/date';

export const HistoryScreen: React.FC = () => {
  const navigate = useNavigate();
  const { user, appointments, cancelAppointment } = useAppState();

  const userAppointments = useMemo(
    () => {
      if (!user || user.isGuest) {
        return [];
      }
      return appointments
        .filter((appointment) => appointment.userId === user.id)
        .sort((left, right) => {
          const leftDate = new Date(`${left.date}T${left.time}:00`).getTime();
          const rightDate = new Date(`${right.date}T${right.time}:00`).getTime();
          return rightDate - leftDate;
        });
    },
    [appointments, user]
  );

  if (!user || user.isGuest) {
    return <Navigate to="/login?redirectTo=%2Fhistory" replace />;
  }

  const upcomingAppointments = userAppointments.filter(
    (appointment) =>
      appointment.status === 'scheduled' && isFutureAppointment(appointment.date, appointment.time)
  );
  const pastAppointments = userAppointments.filter(
    (appointment) =>
      appointment.status === 'completed' ||
      appointment.status === 'cancelled' ||
      !isFutureAppointment(appointment.date, appointment.time)
  );

  const getHemocenter = (hemocenterId: string) =>
    mockHemocenters.find((hemocenter) => hemocenter.id === hemocenterId);

  const isEmpty = userAppointments.length === 0;

  return (
    <MainLayout title="Agenda">
      <div className="space-y-6">
        {isEmpty ? (
          <EmptyState
            icon={<CalendarDays className="h-12 w-12" aria-hidden="true" />}
            title="Nenhum agendamento por aqui"
            description="Quando você confirmar uma doação, ela aparecerá nesta agenda junto com o histórico."
            actionLabel="Buscar hemocentros"
            onAction={() => navigate('/search')}
          />
        ) : (
          <>
            <section className="space-y-3">
              <div>
                <h2 className="h2 font-bold text-text-default">Agendamentos futuros</h2>
                <p className="text-sm text-text-secondary">
                  Acompanhe seus próximos horários e cancele se precisar.
                </p>
              </div>

              {upcomingAppointments.length > 0 ? (
                <div className="space-y-3">
                  {upcomingAppointments.map((appointment) => {
                    const hemocenter = getHemocenter(appointment.hemocenterId);
                    return (
                      <AppointmentCard
                        key={appointment.id}
                        appointment={appointment}
                        hemocenterName={hemocenter?.name}
                        hemocenterAddress={hemocenter?.address}
                        onCancel={() => cancelAppointment(appointment.id)}
                      />
                    );
                  })}
                </div>
              ) : (
                <EmptyState
                  icon={<CalendarDays className="h-10 w-10" aria-hidden="true" />}
                  title="Nenhum horário futuro"
                  description="Você pode iniciar uma nova pré-triagem para marcar sua próxima doação."
                  actionLabel="Agendar doação"
                  onAction={() => navigate('/search')}
                />
              )}
            </section>

            <section className="space-y-3">
              <div>
                <h2 className="h2 font-bold text-text-default">Histórico</h2>
                <p className="text-sm text-text-secondary">
                  Doações concluídas mockadas e agendamentos cancelados ficam salvos aqui.
                </p>
              </div>

              {pastAppointments.length > 0 ? (
                <div className="space-y-3">
                  {pastAppointments.map((appointment) => {
                    const hemocenter = getHemocenter(appointment.hemocenterId);
                    return (
                      <AppointmentCard
                        key={appointment.id}
                        appointment={appointment}
                        hemocenterName={hemocenter?.name}
                        hemocenterAddress={hemocenter?.address}
                      />
                    );
                  })}
                </div>
              ) : (
                <EmptyState
                  icon={<HeartPulse className="h-10 w-10" aria-hidden="true" />}
                  title="Seu histórico está vazio"
                  description="As doações concluídas mockadas e cancelamentos aparecem aqui."
                />
              )}
            </section>
          </>
        )}
      </div>
    </MainLayout>
  );
};
