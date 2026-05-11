import React, { useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { Bell, ChevronRight, Droplets, Search, TriangleAlert } from 'lucide-react';
import { Button } from '../../components/ui/Button';
import { Card } from '../../components/ui/Card';
import { Badge } from '../../components/ui/Badge';
import { TopBar } from '../../components/ui/TopBar';
import { BottomNav } from '../../components/ui/BottomNav';
import { ImpactSummary } from '../../components/domain/ImpactSummary';
import { HemocenterCard } from '../../components/domain/HemocenterCard';
import { AppointmentCard } from '../../components/domain/AppointmentCard';
import { useAppState } from '../../hooks/useAppState';
import { mockHemocenters } from '../../data/mockHemocenters';
import { mainNavItems } from '../../data/navigation';
import { isFutureAppointment } from '../../utils/date';

export const HomeScreen: React.FC = () => {
  const navigate = useNavigate();
  const { user, appointments, notifications, preferences } = useAppState();
  const isGuestMode = !user || user.isGuest;

  // Notificações não lidas
  const unreadNotifications = useMemo(
    () => (preferences.notificationsEnabled ? notifications.filter((n) => !n.read) : []),
    [notifications, preferences.notificationsEnabled]
  );

  // Hemocentros próximos (distância < 10km)
  const nearbyHemocenters = useMemo(
    () => mockHemocenters.filter((h) => h.distanceKm < 10),
    []
  );

  // Próximo agendamento (primeira data futura)
  const nextAppointment = useMemo(() => {
    return appointments
      .filter(
        (appointment) =>
          appointment.userId === user?.id &&
          appointment.status === 'scheduled' &&
          isFutureAppointment(appointment.date, appointment.time)
      )
      .sort(
        (left, right) =>
          new Date(`${left.date}T${left.time}:00`).getTime() -
          new Date(`${right.date}T${right.time}:00`).getTime()
      )[0];
  }, [appointments, user?.id]);

  // Estoque crítico do tipo sanguíneo do usuário
  const userBloodTypeStocks = useMemo(() => {
    if (!user?.bloodType) return null;

    const bloodType = user.bloodType as keyof typeof mockHemocenters[0]['stock'];
    const criticalStocks = nearbyHemocenters
      .filter((h) => h.stock[bloodType] === 'critical')
      .map((h) => h.name);

    if (criticalStocks.length === 0) return null;

    return {
      bloodType: user.bloodType,
      count: criticalStocks.length,
      hemocenters: criticalStocks,
    };
  }, [user?.bloodType, nearbyHemocenters]);

  const getHemocenterName = (hemocenterId: string) => {
    return mockHemocenters.find((h) => h.id === hemocenterId)?.name || 'Hemocentro';
  };

  return (
    <div className="min-h-screen bg-background pb-24 flex flex-col">
      {/* Top Bar com notificação */}
      <TopBar
        title="Doe+"
        showBackButton={false}
        rightAction={
          unreadNotifications.length > 0
            ? {
                label: 'Notificações',
                icon: (
                  <div className="relative">
                    <Bell className="h-6 w-6" strokeWidth={2.25} aria-hidden="true" />
                    <span className="absolute -top-1 -right-1 bg-error text-white text-xs rounded-full w-5 h-5 flex items-center justify-center font-bold">
                      {unreadNotifications.length}
                    </span>
                  </div>
                ),
                onClick: () => navigate('/notifications'),
              }
            : {
                label: 'Notificações',
                icon: <Bell className="h-6 w-6" strokeWidth={2.25} aria-hidden="true" />,
                onClick: () => navigate('/notifications'),
              }
        }
      />

      {/* Content */}
      <div className="mx-auto flex-1 w-full max-w-[420px] px-6 py-6 space-y-6">
        {/* Welcome */}
        <div>
          <h1 className="h1 font-bold text-text-default mb-1">
            Bem-vindo, {user?.name || 'visitante'}!
          </h1>
          <p className="text-text-secondary">
            Sua doação pode salvar até 4 vidas
          </p>
        </div>

        {/* Impact Summary - only for logged in users */}
        {!isGuestMode && (
          <ImpactSummary
            donationsCount={user?.donationsCount || 0}
            livesHelped={(user?.donationsCount || 0) * 4}
          />
        )}

        {/* Blood Type Critical Alert */}
        {userBloodTypeStocks && (
          <Card variant="highlight">
            <div className="flex gap-3 items-start">
              <TriangleAlert className="h-6 w-6 shrink-0 text-error mt-0.5" aria-hidden="true" />
              <div className="flex-1">
                <h3 className="h3 font-bold text-error mb-1">
                  Seu tipo {userBloodTypeStocks.bloodType} está crítico!
                </h3>
                <p className="text-sm text-text-secondary mb-2">
                  {userBloodTypeStocks.count} hemocentro(s) próximo(s) precisa(m) urgentemente
                </p>
                <p className="text-xs text-text-muted">
                  {userBloodTypeStocks.hemocenters.join(', ')}
                </p>
              </div>
            </div>
          </Card>
        )}

        {/* Main CTA */}
        <Button
          variant="primary"
          size="md"
          onClick={() => navigate('/search')}
          fullWidth
        >
          <span className="inline-flex items-center justify-center gap-2">
            {isGuestMode ? (
              <Search className="h-4 w-4" strokeWidth={2.3} aria-hidden="true" />
            ) : (
              <Droplets className="h-4 w-4" strokeWidth={2.3} aria-hidden="true" />
            )}
            {isGuestMode ? 'Buscar hemocentros' : 'Agendar doação'}
          </span>
        </Button>

        {/* Next Appointment - only for logged in users */}
        {!isGuestMode && nextAppointment && (
          <div>
            <h2 className="h2 font-bold text-text-default mb-3">Próximo agendamento</h2>
            <AppointmentCard
              appointment={nextAppointment}
              hemocenterName={getHemocenterName(nextAppointment.hemocenterId)}
              onClick={() => navigate('/history')}
            />
          </div>
        )}

        {/* Nearby Hemocenters */}
        <div>
          <div className="flex items-center justify-between mb-3">
            <h2 className="h2 font-bold text-text-default">Hemocentros próximos</h2>
            <button
              onClick={() => navigate('/search')}
              className="text-primary text-sm font-semibold hover:text-primary-dark transition-colors"
            >
              <span className="inline-flex items-center gap-1">
                Ver todos
                <ChevronRight className="h-4 w-4" strokeWidth={2.4} aria-hidden="true" />
              </span>
            </button>
          </div>
          <div className="space-y-3">
            {nearbyHemocenters.slice(0, 3).map((hemocenter) => (
              <HemocenterCard
                key={hemocenter.id}
                hemocenter={hemocenter}
                onClick={() => navigate(`/hemocenter/${hemocenter.id}`)}
                showStock={false}
              />
            ))}
          </div>
        </div>

        {/* Blood Stocks Summary */}
        <div>
          <h2 className="h2 font-bold text-text-default mb-3">Estoques críticos</h2>
          <div className="grid grid-cols-2 gap-3">
            {(['O-', 'O+', 'AB-', 'B-'] as const).map((bloodType) => {
              const hemocentersWithCritical = mockHemocenters.filter(
                (h) => h.stock[bloodType] === 'critical'
              );
              return (
                <Card key={bloodType} variant="default">
                  <div className="text-center">
                    <p className="h3 font-bold text-error mb-1">{bloodType}</p>
                    <Badge variant="critical" size="sm" className="mx-auto">
                      {hemocentersWithCritical.length} crítico(s)
                    </Badge>
                  </div>
                </Card>
              );
            })}
          </div>
        </div>

        {/* Guest Info */}
        {isGuestMode && (
          <Card variant="default">
            <div className="text-center">
              <p className="text-sm text-text-secondary mb-3">
                Você está navegando como visitante
              </p>
              <Button
                variant="secondary"
                size="sm"
                onClick={() => navigate('/login')}
                fullWidth
              >
                Fazer login para agendar
              </Button>
            </div>
          </Card>
        )}
      </div>

      {/* Bottom Nav */}
      <BottomNav items={mainNavItems} />
    </div>
  );
};
