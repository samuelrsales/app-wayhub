import React, { useMemo, useState } from 'react';
import {
  AlertCircle,
  BadgeCheck,
  BellOff,
  BellRing,
  BookHeart,
  CalendarClock,
  CheckCircle2,
  Clock3,
  Droplets,
  HeartHandshake,
  MapPin,
  Phone,
  Search,
  ShieldCheck,
  TriangleAlert,
} from 'lucide-react';
import { Navigate, useNavigate, useParams } from 'react-router-dom';
import { Card } from '../../components/ui/Card';
import { Badge } from '../../components/ui/Badge';
import { Button } from '../../components/ui/Button';
import { TopBar } from '../../components/ui/TopBar';
import { BottomNav } from '../../components/ui/BottomNav';
import { AppointmentSlotPicker } from '../../components/domain/AppointmentSlotPicker';
import { AppointmentSummary } from '../../components/domain/AppointmentSummary';
import { BloodStockCard } from '../../components/domain/BloodStockCard';
import { EmptyState } from '../../components/domain/EmptyState';
import { NotificationItem } from '../../components/domain/NotificationItem';
import { ScreeningQuestion } from '../../components/domain/ScreeningQuestion';
import { ScreeningResultCard } from '../../components/domain/ScreeningResultCard';
import { SlotPreview } from '../../components/domain/SlotPreview';
import { SegmentedControl } from '../../components/ui/Switch';
import { useAppState } from '../../hooks/useAppState';
import { faqSections } from '../../data/faqContent';
import { mockHemocenters } from '../../data/mockHemocenters';
import { mockStocks, stockStatusConfig } from '../../data/mockStocks';
import { screeningQuestions } from '../../data/screeningQuestions';
import { mainNavItems } from '../../data/navigation';
import type { BloodType, ScreeningAnswer, StockStatus } from '../../types/domain';
import { formatDateTime } from '../../utils/date';
import { formatDistance } from '../../utils/distance';
import { checkEligibility } from '../../utils/eligibility';

const BLOOD_TYPES: BloodType[] = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'];


const sortAnswersByQuestionOrder = (answers: ScreeningAnswer[]) =>
  [...answers].sort(
    (left, right) =>
      screeningQuestions.findIndex((question) => question.id === left.questionId) -
      screeningQuestions.findIndex((question) => question.id === right.questionId)
  );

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

      <div className="mx-auto flex-1 w-full max-w-[420px] px-6 py-6 space-y-6">
        <div>
          <h2 className="text-2xl font-bold text-text-default">Termômetro de Estoques</h2>
          {criticalTypes.length > 0 && (
            <p className="mt-1 text-sm font-semibold text-error">
              {criticalTypes.length} tipo(s) em estado crítico
            </p>
          )}
        </div>

        <div className="grid grid-cols-2 gap-2">
          {(Object.entries(stockStatusConfig) as [StockStatus, typeof stockStatusConfig[StockStatus]][]).map(
            ([statusKey, cfg]) => (
              <div key={statusKey} className="flex items-center gap-2">
                <span
                  className="inline-flex h-6 w-6 items-center justify-center rounded-full text-white"
                  style={{ backgroundColor: cfg.color }}
                  aria-hidden="true"
                >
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
                  className="h-3 w-3 rounded-full flex-shrink-0"
                  style={{ backgroundColor: cfg.color }}
                  aria-hidden="true"
                />
                <span className="text-xs text-text-secondary">{cfg.label}</span>
              </div>
            )
          )}
        </div>

        <div>
          <p className="mb-3 text-sm text-text-muted">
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

        {user?.bloodType && (
          <Card variant="highlight">
            <div className="flex items-start gap-3">
              <Droplets className="mt-0.5 h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
              <div>
                <p className="font-bold text-text-default">Seu tipo: {user.bloodType}</p>
                <p className="mt-1 text-sm text-text-secondary">
                  Status atual:{' '}
                  <span
                    className={
                      mockStocks[user.bloodType] === 'critical'
                        ? 'font-semibold text-error'
                        : mockStocks[user.bloodType] === 'low'
                          ? 'font-semibold text-warning'
                          : 'font-semibold text-success'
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
            <p className="text-center text-sm text-text-secondary">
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

export const HemocenterDetailScreen: React.FC = () => {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();
  const { user } = useAppState();
  const requiresLogin = !user || user.isGuest;

  const hemocenter = useMemo(() => mockHemocenters.find((item) => item.id === id), [id]);
  const availableSlotsCount = useMemo(
    () => hemocenter?.availableSlots.filter((slot) => slot.available).length ?? 0,
    [hemocenter]
  );
  const criticalTypes = useMemo(() => {
    if (!hemocenter) return [];
    return BLOOD_TYPES.filter((bloodType) => hemocenter.stock[bloodType] === 'critical');
  }, [hemocenter]);

  const userTypeIsCritical = useMemo(
    () => !!user?.bloodType && criticalTypes.includes(user.bloodType as typeof criticalTypes[number]),
    [user?.bloodType, criticalTypes]
  );

  const handleShare = async () => {
    if (!hemocenter) return;
    const types = userTypeIsCritical && user?.bloodType ? [user.bloodType] : criticalTypes;
    const msg = `🩸 ${hemocenter.name} precisa urgentemente de doadores do tipo ${types.join(', ')}! Ajude salvando vidas. Acesse o Doe+ para agendar sua doação.`;
    if (navigator.share) {
      await navigator.share({ title: 'Doe+: doação urgente', text: msg }).catch(() => null);
    } else {
      await navigator.clipboard.writeText(msg).catch(() => null);
    }
  };

  const handleStartScreening = () => {
    if (!user || user.isGuest) {
      navigate(`/login?redirectTo=${encodeURIComponent(`/screening/${id}`)}`);
      return;
    }

    navigate(`/screening/${id}`);
  };

  if (!hemocenter) {
    return (
      <div className="min-h-screen bg-background flex flex-col">
        <TopBar title="Detalhes" onBack={() => navigate(-1)} />
        <div className="flex-1 flex flex-col items-center justify-center px-6 text-center">
          <Search className="mb-4 h-12 w-12 text-primary" strokeWidth={2} aria-hidden="true" />
          <h2 className="mb-2 text-xl font-bold text-text-default">Hemocentro não encontrado</h2>
          <p className="mb-6 text-sm text-text-secondary">Este hemocentro não está disponível.</p>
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

      <div className="mx-auto flex-1 w-full max-w-[420px] px-6 py-6 space-y-6">
        <div>
          <div className="mb-1 flex items-start justify-between gap-3">
            <h1 className="flex-1 text-2xl font-bold leading-tight text-text-default">
              {hemocenter.name}
            </h1>
            {hemocenter.distanceKm < 5 && (
              <Badge variant="info" size="sm" className="mt-1 flex-shrink-0">
                Perto
              </Badge>
            )}
          </div>
          <p className="text-sm text-text-secondary">{hemocenter.city}</p>
          <p className="mt-1 text-sm font-semibold text-primary">
            {formatDistance(hemocenter.distanceKm)} de distância
          </p>
        </div>

        <Card variant="default">
          <div className="space-y-3">
            <div className="flex items-start gap-3">
              <MapPin className="mt-0.5 h-4 w-4 flex-shrink-0 text-primary" aria-hidden="true" />
              <div>
                <p className="mb-0.5 text-xs font-semibold uppercase tracking-wide text-text-muted">
                  Endereço
                </p>
                <p className="text-sm text-text-default">{hemocenter.address}</p>
                <p className="text-xs text-text-muted">{hemocenter.city}</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Clock3 className="mt-0.5 h-4 w-4 flex-shrink-0 text-primary" aria-hidden="true" />
              <div>
                <p className="mb-0.5 text-xs font-semibold uppercase tracking-wide text-text-muted">
                  Horário
                </p>
                <p className="text-sm text-text-default">{hemocenter.openingHours}</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Phone className="mt-0.5 h-4 w-4 flex-shrink-0 text-primary" aria-hidden="true" />
              <div>
                <p className="mb-0.5 text-xs font-semibold uppercase tracking-wide text-text-muted">
                  Telefone
                </p>
                <p className="text-sm text-text-default">{hemocenter.phone}</p>
              </div>
            </div>
          </div>
        </Card>

        {criticalTypes.length > 0 && (
          <div className="rounded-lg bg-primary-soft p-4 space-y-3">
            <div className="flex items-start gap-2">
              <TriangleAlert className="h-4 w-4 flex-shrink-0 text-error mt-0.5" aria-hidden="true" />
              <div className="flex-1">
                <p className="text-sm font-bold text-error mb-0.5">Estoque crítico</p>
                <p className="text-sm text-error/80">
                  {criticalTypes.join(', ')} {criticalTypes.length === 1 ? 'precisa' : 'precisam'} de doadores urgentemente
                </p>
              </div>
            </div>
            <button
              onClick={handleShare}
              className="w-full flex items-center justify-center gap-2 rounded-lg border border-error/40 bg-white/60 px-4 py-2 text-sm font-semibold text-error transition-colors active:bg-white/90"
            >
              <HeartHandshake className="h-4 w-4" aria-hidden="true" />
              {userTypeIsCritical ? 'Compartilhar — seu tipo está crítico aqui' : 'Compartilhar com outros doadores'}
            </button>
          </div>
        )}

        <div>
          <div className="mb-3 flex items-center justify-between">
            <h2 className="text-lg font-bold text-text-default">Termômetro de estoque</h2>
            <span className="text-sm text-text-muted">8 tipos sanguíneos</span>
          </div>
          <div className="grid grid-cols-2 gap-3">
            {BLOOD_TYPES.map((bloodType) => (
              <BloodStockCard
                key={bloodType}
                bloodType={bloodType}
                status={hemocenter.stock[bloodType]}
                isUserType={user?.bloodType === bloodType}
              />
            ))}
          </div>
        </div>

        <div>
          <div className="mb-3 flex items-center justify-between">
            <h2 className="text-lg font-bold text-text-default">Horários disponíveis</h2>
            <span className="text-sm text-text-muted">{availableSlotsCount} vaga(s)</span>
          </div>
          <SlotPreview slots={hemocenter.availableSlots} disabled />
          {availableSlotsCount === 0 && (
            <p className="mt-2 text-center text-xs text-text-muted">
              Novos horários são liberados regularmente
            </p>
          )}
        </div>

        <Card variant="default">
          <h3 className="mb-2 text-sm font-bold text-text-default">Antes de vir, lembre-se:</h3>
          <ul className="space-y-1">
            {[
              'Estar em bom estado de saúde',
              'Ter dormido pelo menos 6 horas',
              'Não estar em jejum (comer antes)',
              'Trazer documento com foto',
            ].map((item) => (
              <li key={item} className="flex items-start gap-2 text-sm text-text-secondary">
                <ShieldCheck
                  className="mt-0.5 h-3.5 w-3.5 flex-shrink-0 text-success"
                  aria-hidden="true"
                />
                {item}
              </li>
            ))}
          </ul>
        </Card>
      </div>

      <div className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[420px] border-t border-border bg-surface px-6 py-4">
        <Button
          variant="primary"
          size="md"
          onClick={handleStartScreening}
          fullWidth
          disabled={availableSlotsCount === 0}
        >
          {availableSlotsCount === 0
            ? 'Sem horários disponíveis'
              : requiresLogin
              ? 'Fazer login para iniciar pré-triagem'
              : 'Iniciar pré-triagem'}
        </Button>
        {requiresLogin && availableSlotsCount > 0 && (
          <p className="mt-2 text-center text-xs text-text-muted">
            Faça login para agendar sua doação
          </p>
        )}
      </div>
    </div>
  );
};

// ─── ScreeningScreen ─────────────────────────────────────────────────────────

export const ScreeningScreen: React.FC = () => {
  const navigate = useNavigate();
  const { hemocenterId } = useParams<{ hemocenterId: string }>();
  const { user, screeningDraft, saveScreeningDraft, clearScreeningDraft } = useAppState();
  const hemocenter = useMemo(
    () => mockHemocenters.find((item) => item.id === hemocenterId),
    [hemocenterId]
  );
  const activeDraft =
    screeningDraft && screeningDraft.hemocenterId === hemocenterId ? screeningDraft : undefined;
  const initialAnswers = useMemo(
    () => sortAnswersByQuestionOrder(activeDraft?.answers ?? []),
    [activeDraft]
  );
  const initialResult = activeDraft?.result;
  const [answers, setAnswers] = useState<ScreeningAnswer[]>(initialAnswers);
  const [result, setResult] = useState(initialResult);
  const initialQuestionIndex = initialResult
    ? screeningQuestions.length - 1
    : Math.min(initialAnswers.length, screeningQuestions.length - 1);
  const [currentIndex, setCurrentIndex] = useState(initialQuestionIndex);

  if (!hemocenterId || !hemocenter) {
    return <Navigate to="/search" replace />;
  }

  if (!user || user.isGuest) {
    return (
      <Navigate
        to={`/login?redirectTo=${encodeURIComponent(`/screening/${hemocenterId}`)}`}
        replace
      />
    );
  }

  const currentQuestion = screeningQuestions[currentIndex];

  const handleAnswer = (answerValue: boolean) => {
    const nextAnswers = sortAnswersByQuestionOrder([
      ...answers.filter((answer) => answer.questionId !== currentQuestion.id),
      {
        questionId: currentQuestion.id,
        answer: answerValue,
      },
    ]);

    setAnswers(nextAnswers);

    const nextResult = checkEligibility(nextAnswers, screeningQuestions);
    const isLastQuestion = currentIndex === screeningQuestions.length - 1;

    if (!nextResult.eligible || isLastQuestion) {
      setResult(nextResult);
      saveScreeningDraft(hemocenterId, nextAnswers, nextResult);
      return;
    }

    saveScreeningDraft(hemocenterId, nextAnswers);
    setCurrentIndex((prev) => prev + 1);
  };

  const handleBack = () => {
    if (result) {
      setResult(undefined);
      saveScreeningDraft(hemocenterId, answers);
      return;
    }

    if (currentIndex === 0) {
      navigate(-1);
      return;
    }

    const previousQuestion = screeningQuestions[currentIndex - 1];
    const nextAnswers = answers.filter((answer) => answer.questionId !== previousQuestion.id);
    setAnswers(nextAnswers);
    setCurrentIndex((prev) => prev - 1);
    saveScreeningDraft(hemocenterId, nextAnswers);
  };

  const handleRestart = () => {
    setAnswers([]);
    setResult(undefined);
    setCurrentIndex(0);
    clearScreeningDraft();
  };

  return (
    <div className="min-h-screen bg-background pb-24 flex flex-col">
      <TopBar title="Pré-triagem" onBack={handleBack} />
      <div className="mx-auto flex-1 w-full max-w-[420px] px-6 py-6 space-y-6">
        <div className="space-y-2">
          <p className="text-sm text-text-secondary">
            {hemocenter.name} · {hemocenter.city}
          </p>
          <h2 className="text-2xl font-bold text-text-default">
            Responda antes de escolher seu horário
          </h2>
          <p className="text-sm text-text-secondary">
            Esta etapa simula uma checagem inicial e controla o acesso ao agendamento.
          </p>
        </div>

        {result ? (
          <ScreeningResultCard
            result={result}
            primaryLabel={result.eligible ? 'Escolher data e horário' : 'Voltar ao hemocentro'}
            onPrimaryAction={() =>
              result.eligible
                ? navigate(`/schedule/${hemocenterId}`)
                : navigate(`/hemocenter/${hemocenterId}`)
            }
            secondaryLabel={result.eligible ? 'Refazer pré-triagem' : 'Responder novamente'}
            onSecondaryAction={handleRestart}
          />
        ) : (
          <ScreeningQuestion
            question={currentQuestion}
            currentQuestion={currentIndex + 1}
            totalQuestions={screeningQuestions.length}
            onYes={() => handleAnswer(true)}
            onNo={() => handleAnswer(false)}
            canGoBack
            onBack={handleBack}
          />
        )}
      </div>
    </div>
  );
};

// ─── ScheduleScreen ──────────────────────────────────────────────────────────

export const ScheduleScreen: React.FC = () => {
  const navigate = useNavigate();
  const { hemocenterId } = useParams<{ hemocenterId: string }>();
  const { user, screeningDraft, createAppointment } = useAppState();
  
  // Hooks devem estar no início para manter ordem consistente
  const [selectedDate, setSelectedDate] = useState<string>();
  const [selectedSlotId, setSelectedSlotId] = useState<string>();
  
  const hemocenter = useMemo(
    () => mockHemocenters.find((item) => item.id === hemocenterId),
    [hemocenterId]
  );

  if (!hemocenterId || !hemocenter) {
    return <Navigate to="/search" replace />;
  }

  if (!user || user.isGuest) {
    return (
      <Navigate
        to={`/login?redirectTo=${encodeURIComponent(`/screening/${hemocenterId}`)}`}
        replace
      />
    );
  }

  if (
    screeningDraft?.hemocenterId !== hemocenterId ||
    !screeningDraft.result ||
    !screeningDraft.result.eligible
  ) {
    return <Navigate to={`/screening/${hemocenterId}`} replace />;
  }

  const availableSlots = hemocenter.availableSlots.filter((slot) => slot.available);
  const screeningResult = screeningDraft.result;
  const fallbackSlot = availableSlots[0];

  if (!fallbackSlot) {
    return <Navigate to={`/hemocenter/${hemocenterId}`} replace />;
  }

  const selectedSlot = availableSlots.find((slot) => slot.id === selectedSlotId);
  const summaryDate = selectedSlot?.date || selectedDate || fallbackSlot?.date || '';
  const summaryTime = selectedSlot?.time || 'Selecione um horário';

  const handleSelectDate = (date: string) => {
    setSelectedDate(date);
    setSelectedSlotId(undefined);
  };

  const handleConfirm = () => {
    if (!selectedSlot) return;

    const appointment = createAppointment({
      hemocenterId,
      slotId: selectedSlot.id,
      date: selectedSlot.date,
      time: selectedSlot.time,
      screeningResult,
    });

    if (appointment) {
      navigate(`/schedule/success/${appointment.id}`);
    }
  };

  return (
    <div className="min-h-screen bg-background pb-28 flex flex-col">
      <TopBar title="Agendar" onBack={() => navigate(-1)} />
      <div className="mx-auto flex-1 w-full max-w-[420px] px-6 py-6 space-y-6">
        <div className="space-y-2">
          <p className="text-sm text-text-secondary">Pré-triagem aprovada</p>
          <h2 className="text-2xl font-bold text-text-default">Escolha sua data e horário</h2>
          <p className="text-sm text-text-secondary">
            Seu agendamento só será confirmado depois que um horário for selecionado.
          </p>
        </div>

        <AppointmentSummary
          hemocenter={hemocenter}
          date={summaryDate}
          time={summaryTime}
          title="Hemocentro escolhido"
        />

        <AppointmentSlotPicker
          slots={hemocenter.availableSlots}
          selectedDate={selectedDate}
          selectedSlotId={selectedSlotId}
          onSelectDate={handleSelectDate}
          onSelectSlot={setSelectedSlotId}
        />

        {!selectedSlot && (
          <Card variant="default">
            <p className="text-sm text-text-secondary">
              Escolha um slot para liberar a confirmação do agendamento.
            </p>
          </Card>
        )}

        {selectedSlot && (
          <Card variant="highlight" className="space-y-2">
            <p className="text-sm font-bold text-text-default">Resumo rápido</p>
            <p className="text-sm text-text-secondary">
              {formatDateTime(selectedSlot.date, selectedSlot.time)}
            </p>
          </Card>
        )}
      </div>

      <div className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[420px] border-t border-border bg-surface px-6 py-4">
        <Button variant="primary" size="md" onClick={handleConfirm} disabled={!selectedSlot}>
          Confirmar agendamento
        </Button>
      </div>
    </div>
  );
};

// ─── ScheduleSuccessScreen ───────────────────────────────────────────────────

export const ScheduleSuccessScreen: React.FC = () => {
  const navigate = useNavigate();
  const { appointmentId } = useParams<{ appointmentId: string }>();
  const { user, appointments } = useAppState();

  if (!user || user.isGuest) {
    return <Navigate to="/login?redirectTo=%2Fhistory" replace />;
  }

  const appointment = appointments.find(
    (item) => item.id === appointmentId && item.userId === user.id
  );

  if (!appointment) {
    return <Navigate to="/history" replace />;
  }

  const hemocenter = mockHemocenters.find((item) => item.id === appointment.hemocenterId);

  if (!hemocenter) {
    return <Navigate to="/history" replace />;
  }

  return (
    <div className="min-h-screen bg-background pb-24 flex flex-col">
      <TopBar title="Sucesso" onBack={() => navigate('/history')} />
      <div className="mx-auto flex-1 w-full max-w-[420px] px-6 py-6 space-y-6">
        <Card variant="default" className="space-y-4 text-center border-2 border-success/30">
          <div className="mx-auto inline-flex h-16 w-16 items-center justify-center rounded-full bg-success/10 text-success">
            <CheckCircle2 className="h-8 w-8" aria-hidden="true" />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-success">Agendamento confirmado</h2>
            <p className="mt-2 text-sm text-text-secondary">
              Seu horário foi reservado com sucesso. Obrigado por seguir com a doação.
            </p>
          </div>
        </Card>

        <AppointmentSummary hemocenter={hemocenter} date={appointment.date} time={appointment.time} />

        <Card variant="default" className="space-y-3">
          <div className="flex items-center gap-2">
            <HeartHandshake className="h-5 w-5 text-primary" aria-hidden="true" />
            <h3 className="text-sm font-bold text-text-default">Orientações antes da doação</h3>
          </div>
          <ul className="space-y-2 text-sm text-text-secondary">
            <li>Alimente-se bem antes de sair de casa.</li>
            <li>Leve um documento com foto para o atendimento.</li>
            <li>Hidrate-se bastante ao longo do dia.</li>
          </ul>
        </Card>

        <div className="rounded-card bg-accent-soft p-4">
          <div className="flex items-start gap-3">
            <CalendarClock className="mt-0.5 h-5 w-5 shrink-0 text-accent" aria-hidden="true" />
            <p className="text-sm text-text-default">
              Acompanhe este compromisso na sua agenda para cancelar ou revisar os detalhes.
            </p>
          </div>
        </div>

        <Button variant="success" size="md" onClick={() => navigate('/history')}>
          Ir para Histórico
        </Button>
      </div>
    </div>
  );
};

// ─── Telas auxiliares ────────────────────────────────────────────────────────

export const NotificationsScreen: React.FC = () => {
  const navigate = useNavigate();
  const { user, notifications, preferences, markNotificationAsRead, updatePreferences } =
    useAppState();

  if (!user || user.isGuest) {
    return <Navigate to="/login?redirectTo=%2Fnotifications" replace />;
  }

  const unreadCount = notifications.filter((notification) => !notification.read).length;

  return (
    <div className="min-h-screen bg-background pb-24 flex flex-col">
      <TopBar title="Notificações" onBack={() => navigate('/home')} />
      <div className="mx-auto flex-1 w-full max-w-[420px] px-6 py-6">
        <div className="space-y-6">
          <div>
            <h2 className="mb-1 text-2xl font-bold text-text-default">Minhas notificações</h2>
            <p className="text-sm text-text-secondary">
              Alertas mockados de estoque, agenda e elegibilidade ficam salvos localmente.
            </p>
          </div>

          {preferences.notificationsEnabled ? (
            <>
              <Card variant="highlight" className="flex items-center gap-3">
                <BellRing className="h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
                <div>
                  <p className="font-semibold text-text-default">
                    {unreadCount} notificação(ões) não lida(s)
                  </p>
                  <p className="text-sm text-text-secondary">
                    Toque em um card ou use o botão para marcar como lida.
                  </p>
                </div>
              </Card>

              {notifications.length > 0 ? (
                <div className="space-y-3">
                  {notifications.map((notification) => (
                    <NotificationItem
                      key={notification.id}
                      notification={notification}
                      onMarkAsRead={markNotificationAsRead}
                    />
                  ))}
                </div>
              ) : (
                <EmptyState
                  icon={<BellOff className="h-12 w-12" aria-hidden="true" />}
                  title="Nenhuma notificação por aqui"
                  description="Quando houver novos alertas simulados, eles aparecerão nesta lista."
                />
              )}
            </>
          ) : (
            <EmptyState
              icon={<BellOff className="h-12 w-12" aria-hidden="true" />}
              title="Notificações pausadas"
              description="Ative novamente nas configurações para voltar a receber alertas simulados do Doe+."
              actionLabel="Ativar notificações"
              onAction={() => updatePreferences({ notificationsEnabled: true })}
            />
          )}
        </div>
      </div>
      <BottomNav items={mainNavItems} />
    </div>
  );
};

export const SettingsScreen: React.FC = () => {
  const navigate = useNavigate();
  const { user, preferences, updatePreferences, logout } = useAppState();

  if (!user || user.isGuest) {
    return <Navigate to="/login?redirectTo=%2Fsettings" replace />;
  }

  return (
    <div className="min-h-screen bg-background pb-24 flex flex-col">
      <TopBar title="Configurações" onBack={() => navigate('/profile')} />
      <div className="mx-auto flex-1 w-full max-w-[420px] px-6 py-6">
        <div className="space-y-6">
          <div>
            <h2 className="mb-1 text-2xl font-bold text-text-default">Configurações</h2>
            <p className="text-sm text-text-secondary">
              Controle alertas simulados e a sessão local deste dispositivo.
            </p>
          </div>

          <Card variant="default" className="space-y-4">
            <div>
              <p className="font-semibold text-text-default">Notificações simuladas</p>
              <p className="mt-1 text-sm text-text-secondary">
                Quando desativadas, o badge da Home some e a tela de notificações fica pausada.
              </p>
            </div>
            <SegmentedControl
              options={[
                { value: 'on', label: 'Ativadas' },
                { value: 'off', label: 'Desativadas' },
              ]}
              value={preferences.notificationsEnabled ? 'on' : 'off'}
              onChange={(value) =>
                updatePreferences({ notificationsEnabled: value === 'on' })
              }
            />
          </Card>

          <Card variant="default" className="space-y-2">
            <p className="font-semibold text-text-default">Sobre esta sessão</p>
            <p className="text-sm text-text-secondary">
              Login, perfil, agenda e leituras de notificação são persistidos em `LocalStorage`
              para simular comportamento de produção sem backend.
            </p>
          </Card>

          <Button
            variant="outline"
            size="md"
            onClick={() => {
              logout();
              navigate('/login', { replace: true });
            }}
          >
            Logout
          </Button>
        </div>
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
      <div className="mx-auto flex-1 w-full max-w-[420px] px-6 py-6">
        <div className="space-y-6">
          <div>
            <h2 className="mb-1 text-2xl font-bold text-text-default">FAQ e orientações</h2>
            <p className="text-sm text-text-secondary">
              Informações rápidas para ajudar no preparo antes da doação.
            </p>
          </div>

          {faqSections.map((section) => (
            <Card key={section.id} variant="default" className="space-y-3">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-primary-soft text-primary">
                  <BookHeart className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-text-default">{section.title}</h3>
                  <p className="text-sm text-text-secondary">{section.description}</p>
                </div>
              </div>
              <ul className="space-y-2">
                {section.items.map((item) => (
                  <li key={item} className="flex items-start gap-2 text-sm text-text-secondary">
                    <ShieldCheck
                      className="mt-0.5 h-4 w-4 shrink-0 text-success"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </Card>
          ))}

          <Card variant="highlight" className="space-y-3">
            <div className="flex items-start gap-3">
              <HeartHandshake className="mt-0.5 h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
              <div>
                <p className="font-semibold text-text-default">Dica importante</p>
                <p className="text-sm text-text-secondary">
                  Em caso de dúvida específica, a confirmação final sempre depende da equipe do
                  hemocentro no dia do atendimento.
                </p>
              </div>
            </div>
            <Button variant="primary" size="sm" onClick={() => navigate('/search')}>
              Buscar hemocentros
            </Button>
          </Card>
        </div>
      </div>
    </div>
  );
};

export const NotFoundScreen: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center px-6">
      <div className="text-center">
        <p className="mb-4 text-7xl">404</p>
        <h1 className="mb-2 text-3xl font-bold text-primary">Página não encontrada</h1>
        <p className="mb-6 text-text-secondary">Desculpe, não conseguimos encontrar esta página.</p>
        <button
          onClick={() => navigate('/home')}
          className="text-sm font-semibold text-primary transition-colors hover:text-primary-dark"
        >
          Voltar para o início
        </button>
      </div>
    </div>
  );
};
