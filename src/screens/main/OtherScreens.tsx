import React, { useMemo } from 'react';
import { AlertCircle, BadgeCheck, Clock3, Droplets, MapPin, Phone, Search, ShieldCheck, TriangleAlert } from 'lucide-react';
import { Card } from '../../components/ui/Card';
import { Badge } from '../../components/ui/Badge';
import { Button } from '../../components/ui/Button';
import { TopBar } from '../../components/ui/TopBar';
import { BottomNav } from '../../components/ui/BottomNav';
import { BloodStockCard } from '../../components/domain/BloodStockCard';
import { SlotPreview } from '../../components/domain/SlotPreview';
import { useNavigate, useParams } from 'react-router-dom';
import { useAppState } from '../../hooks/useAppState';
import { mockHemocenters } from '../../data/mockHemocenters';
import { mockStocks, stockStatusConfig } from '../../data/mockStocks';
import type { BloodType, StockStatus } from '../../types/domain';
import { mainNavItems } from '../../data/navigation';

const BLOOD_TYPES: BloodType[] = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'];

// ─── StocksScreen ────────────────────────────────────────────────────────────

export const StocksScreen: React.FC = () => {
  const navigate = useNavigate();
  const { user } = useAppState();

  const criticalTypes = useMemo(
    () => BLOOD_TYPES.filter((bt) => mockStocks[bt] === 'critical'),
    []
  );

  return (
    <div className="min-h-screen bg-background pb-24 flex flex-col">
      <TopBar title="Estoques" onBack={() => navigate('/home')} />

      <div className="flex-1 px-6 py-6 space-y-6">
        {/* Título + contagem crítica */}
        <div>
          <h2 className="text-2xl font-bold text-text-default">
            Termômetro de Estoques
          </h2>
          {criticalTypes.length > 0 && (
            <p className="text-sm text-error font-semibold mt-1">
              {criticalTypes.length} tipo(s) em estado crítico
            </p>
          )}
        </div>

        {/* Legenda */}
        <div className="grid grid-cols-2 gap-2">
          {(Object.entries(stockStatusConfig) as [StockStatus, typeof stockStatusConfig[StockStatus]][]).map(
            ([statusKey, cfg]) => (
              <div key={statusKey} className="flex items-center gap-2">
                <span className="inline-flex h-6 w-6 items-center justify-center rounded-full text-white" style={{ backgroundColor: cfg.color }} aria-hidden="true">
                  {statusKey === 'critical' ? (
                    <TriangleAlert className="h-3.5 w-3.5" aria-hidden="true" />
                  ) : statusKey === 'low' ? (
                    <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
                  ) : statusKey === 'stable' ? (
                    <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                  ) : (
                    <BadgeCheck className="h-3.5 w-3.5" aria-hidden="true" />
                  )}
                </span>
                <span
                  className="w-3 h-3 rounded-full flex-shrink-0"
                  style={{ backgroundColor: cfg.color }}
                  aria-hidden="true"
                />
                <span className="text-xs text-text-secondary">{cfg.label}</span>
              </div>
            )
          )}
        </div>

        {/* Grid de tipos sanguíneos */}
        <div>
          <p className="text-sm text-text-muted mb-3">
            Dados agregados de todos os hemocentros cadastrados
          </p>
          <div className="grid grid-cols-2 gap-3">
            {BLOOD_TYPES.map((bloodType) => (
              <BloodStockCard
                key={bloodType}
                bloodType={bloodType}
                status={mockStocks[bloodType]}
                isUserType={user?.bloodType === bloodType}
                onClick={() => navigate('/search')}
              />
            ))}
          </div>
        </div>

        {/* Info sobre tipo do usuário */}
        {user?.bloodType && (
          <Card variant="highlight">
            <div className="flex gap-3 items-start">
              <Droplets className="h-5 w-5 shrink-0 text-primary mt-0.5" aria-hidden="true" />
              <div>
                <p className="font-bold text-text-default">
                  Seu tipo: {user.bloodType}
                </p>
                <p className="text-sm text-text-secondary mt-1">
                  Status atual:{' '}
                  <span
                    className={
                      mockStocks[user.bloodType] === 'critical'
                        ? 'text-error font-semibold'
                        : mockStocks[user.bloodType] === 'low'
                        ? 'text-warning font-semibold'
                        : 'text-success font-semibold'
                    }
                  >
                    {stockStatusConfig[mockStocks[user.bloodType]].label}
                  </span>
                </p>
                {(mockStocks[user.bloodType] === 'critical' ||
                  mockStocks[user.bloodType] === 'low') && (
                  <Button
                    variant="primary"
                    size="sm"
                    onClick={() => navigate('/search')}
                    className="mt-3"
                    fullWidth={false}
                  >
                    Buscar hemocentro
                  </Button>
                )}
              </div>
            </div>
          </Card>
        )}

        {!user?.bloodType && (
          <Card variant="default">
            <p className="text-sm text-text-secondary text-center">
              Complete seu perfil para ver o status do seu tipo sanguíneo em destaque
            </p>
            <Button
              variant="outline"
              size="sm"
              onClick={() => navigate('/profile')}
              className="mt-3"
            >
              Completar perfil
            </Button>
          </Card>
        )}
      </div>

      <BottomNav items={mainNavItems} />
    </div>
  );
};

// ─── HemocenterDetailScreen ───────────────────────────────────────────────────

const STOCK_STATUS_BADGE: Record<StockStatus, 'critical' | 'warning' | 'success' | 'info'> = {
  critical: 'critical',
  low: 'warning',
  stable: 'success',
  full: 'info',
};

const STOCK_STATUS_LABEL: Record<StockStatus, string> = {
  critical: 'Crítico',
  low: 'Baixo',
  stable: 'Estável',
  full: 'Completo',
};

export const HemocenterDetailScreen: React.FC = () => {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();
  const { user } = useAppState();

  const hemocenter = useMemo(
    () => mockHemocenters.find((h) => h.id === id),
    [id]
  );

  const availableSlotsCount = useMemo(
    () => hemocenter?.availableSlots.filter((s) => s.available).length ?? 0,
    [hemocenter]
  );

  const criticalTypes = useMemo(() => {
    if (!hemocenter) return [];
    return BLOOD_TYPES.filter((bt) => hemocenter.stock[bt] === 'critical');
  }, [hemocenter]);

  const handleStartScreening = () => {
    if (!user || user.isGuest) {
      navigate('/login');
      return;
    }
    navigate(`/screening/${id}`);
  };

  if (!hemocenter) {
    return (
      <div className="min-h-screen bg-background flex flex-col">
        <TopBar title="Detalhes" onBack={() => navigate(-1)} />
        <div className="flex-1 flex flex-col items-center justify-center px-6 text-center">
          <Search className="h-12 w-12 mb-4 text-primary" strokeWidth={2} aria-hidden="true" />
          <h2 className="text-xl font-bold text-text-default mb-2">
            Hemocentro não encontrado
          </h2>
          <p className="text-sm text-text-secondary mb-6">
            Este hemocentro não está disponível.
          </p>
          <Button variant="outline" size="sm" onClick={() => navigate('/search')} fullWidth={false}>
            Buscar hemocentros
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background pb-32 flex flex-col">
      <TopBar title="Detalhes" onBack={() => navigate(-1)} />

      <div className="flex-1 px-6 py-6 space-y-6">
        {/* Cabeçalho */}
        <div>
          <div className="flex items-start justify-between gap-3 mb-1">
            <h1 className="text-2xl font-bold text-text-default leading-tight flex-1">
              {hemocenter.name}
            </h1>
            {hemocenter.distanceKm < 5 && (
              <Badge variant="info" size="sm" className="flex-shrink-0 mt-1">
                Perto
              </Badge>
            )}
          </div>
          <p className="text-sm text-text-secondary">{hemocenter.city}</p>
          <p className="text-sm text-primary font-semibold mt-1">
            {hemocenter.distanceKm < 1
              ? `${(hemocenter.distanceKm * 1000).toFixed(0)} m de distância`
              : `${hemocenter.distanceKm} km de distância`}
          </p>
        </div>

        {/* Informações */}
        <Card variant="default">
          <div className="space-y-3">
            <div className="flex gap-3 items-start">
              <MapPin className="h-4 w-4 text-primary flex-shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <p className="text-xs font-semibold text-text-muted uppercase tracking-wide mb-0.5">
                  Endereço
                </p>
                <p className="text-sm text-text-default">{hemocenter.address}</p>
                <p className="text-xs text-text-muted">{hemocenter.city}</p>
              </div>
            </div>
            <div className="flex gap-3 items-start">
              <Clock3 className="h-4 w-4 text-primary flex-shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <p className="text-xs font-semibold text-text-muted uppercase tracking-wide mb-0.5">
                  Horário
                </p>
                <p className="text-sm text-text-default">{hemocenter.openingHours}</p>
              </div>
            </div>
            <div className="flex gap-3 items-start">
              <Phone className="h-4 w-4 text-primary flex-shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <p className="text-xs font-semibold text-text-muted uppercase tracking-wide mb-0.5">
                  Telefone
                </p>
                <p className="text-sm text-text-default">{hemocenter.phone}</p>
              </div>
            </div>
          </div>
        </Card>

        {/* Estoque por tipo sanguíneo */}
        <div>
          <h2 className="text-lg font-bold text-text-default mb-3">
            Estoque por tipo sanguíneo
          </h2>
          {criticalTypes.length > 0 && (
            <div className="flex items-center gap-2 mb-3 p-3 bg-primary-soft rounded-lg">
              <TriangleAlert className="h-4 w-4 text-error flex-shrink-0" aria-hidden="true" />
              <p className="text-sm text-error font-semibold">
                {criticalTypes.join(', ')} em estado crítico
              </p>
            </div>
          )}
          <div className="grid grid-cols-4 gap-2">
            {BLOOD_TYPES.map((bloodType) => {
              const status = hemocenter.stock[bloodType];
              const isUserType = user?.bloodType === bloodType;
              return (
                <div
                  key={bloodType}
                  className={`bg-surface rounded-card p-2 text-center shadow-soft ${
                    isUserType ? 'ring-2 ring-primary' : ''
                  }`}
                >
                  <p className="text-sm font-bold text-text-default mb-1">{bloodType}</p>
                  <Badge variant={STOCK_STATUS_BADGE[status]} size="sm" className="mx-auto text-[10px] px-1 py-0.5">
                    {STOCK_STATUS_LABEL[status]}
                  </Badge>
                </div>
              );
            })}
          </div>
        </div>

        {/* Horários disponíveis */}
        <div>
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-lg font-bold text-text-default">
              Horários disponíveis
            </h2>
            <span className="text-sm text-text-muted">{availableSlotsCount} vaga(s)</span>
          </div>
          <SlotPreview slots={hemocenter.availableSlots} disabled />
          {availableSlotsCount === 0 && (
            <p className="text-xs text-text-muted text-center mt-2">
              Novos horários são liberados regularmente
            </p>
          )}
        </div>

        {/* Orientações */}
        <Card variant="default">
          <h3 className="text-sm font-bold text-text-default mb-2">
            Antes de vir, lembre-se:
          </h3>
          <ul className="space-y-1">
            {[
              'Estar em bom estado de saúde',
              'Ter dormido pelo menos 6 horas',
              'Não estar em jejum (comer antes)',
              'Trazer documento com foto',
            ].map((item) => (
              <li key={item} className="flex gap-2 items-start text-sm text-text-secondary">
                <ShieldCheck className="h-3.5 w-3.5 mt-0.5 flex-shrink-0 text-success" aria-hidden="true" />
                {item}
              </li>
            ))}
          </ul>
        </Card>
      </div>

      {/* CTA fixo no bottom */}
      <div className="fixed bottom-0 left-0 right-0 px-6 py-4 bg-surface border-t border-border">
        <Button
          variant="primary"
          size="md"
          onClick={handleStartScreening}
          fullWidth
          disabled={availableSlotsCount === 0}
        >
          {availableSlotsCount === 0
            ? 'Sem horários disponíveis'
            : user?.isGuest
            ? 'Fazer login para iniciar pré-triagem'
            : 'Iniciar pré-triagem'}
        </Button>
        {user?.isGuest && availableSlotsCount > 0 && (
          <p className="text-xs text-text-muted text-center mt-2">
            Faça login para agendar sua doação
          </p>
        )}
      </div>
    </div>
  );
};

// ─── Telas placeholder (implementadas em fases futuras) ───────────────────────

export const ScreeningScreen: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-background pb-24 flex flex-col">
      <TopBar title="Pré-triagem" onBack={() => navigate(-1)} />
      <div className="flex-1 px-6 py-6">
        <h2 className="text-2xl font-bold text-text-default mb-3">Pré-triagem</h2>
        <Card variant="default">
          <p className="text-text-secondary">Esta tela será implementada em breve</p>
        </Card>
      </div>
    </div>
  );
};

export const ScheduleScreen: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-background pb-24 flex flex-col">
      <TopBar title="Agendar" onBack={() => navigate(-1)} />
      <div className="flex-1 px-6 py-6">
        <h2 className="text-2xl font-bold text-text-default mb-3">Agendar doação</h2>
        <Card variant="default">
          <p className="text-text-secondary">Esta tela será implementada em breve</p>
        </Card>
      </div>
    </div>
  );
};

export const ScheduleSuccessScreen: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-background pb-24 flex flex-col">
      <TopBar title="Sucesso" onBack={() => navigate('/home')} />
      <div className="flex-1 px-6 py-6">
        <h2 className="text-2xl font-bold text-text-default mb-3">Agendamento confirmado</h2>
        <Card variant="default">
          <p className="text-text-secondary">Esta tela será implementada em breve</p>
        </Card>
      </div>
    </div>
  );
};

export const NotificationsScreen: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-background pb-24 flex flex-col">
      <TopBar title="Notificações" onBack={() => navigate('/home')} />
      <div className="flex-1 px-6 py-6">
        <h2 className="text-2xl font-bold text-text-default mb-3">Minhas notificações</h2>
        <Card variant="default">
          <p className="text-text-secondary">Esta tela será implementada em breve</p>
        </Card>
      </div>
      <BottomNav items={mainNavItems} />
    </div>
  );
};

export const SettingsScreen: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-background pb-24 flex flex-col">
      <TopBar title="Configurações" onBack={() => navigate('/profile')} />
      <div className="flex-1 px-6 py-6">
        <h2 className="text-2xl font-bold text-text-default mb-3">Configurações</h2>
        <Card variant="default">
          <p className="text-text-secondary">Esta tela será implementada em breve</p>
        </Card>
      </div>
      <BottomNav items={mainNavItems} />
    </div>
  );
};

export const FAQScreen: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-background pb-24 flex flex-col">
      <TopBar title="Perguntas frequentes" onBack={() => navigate(-1)} />
      <div className="flex-1 px-6 py-6">
        <h2 className="text-2xl font-bold text-text-default mb-3">FAQ</h2>
        <Card variant="default">
          <p className="text-text-secondary">Esta tela será implementada em breve</p>
        </Card>
      </div>
    </div>
  );
};

export const NotFoundScreen: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center px-6">
      <div className="text-center">
        <p className="text-7xl mb-4">404</p>
        <h1 className="text-3xl font-bold text-primary mb-2">Página não encontrada</h1>
        <p className="text-text-secondary mb-6">
          Desculpe, não conseguimos encontrar esta página.
        </p>
        <button
          onClick={() => navigate('/home')}
          className="text-primary text-sm font-semibold hover:text-primary-dark transition-colors"
        >
          Voltar para o início
        </button>
      </div>
    </div>
  );
};
