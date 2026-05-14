import React, { useEffect, useMemo, useState } from 'react';
import { CalendarHeart, ChevronRight, HeartHandshake, LogOut, Settings2 } from 'lucide-react';
import { Navigate, useNavigate } from 'react-router-dom';
import { MainLayout } from './MainLayout';
import { Card } from '../../components/ui/Card';
import { Input } from '../../components/ui/Input';
import { Select } from '../../components/ui/Select';
import { Button } from '../../components/ui/Button';
import { ImpactSummary } from '../../components/domain/ImpactSummary';
import { useAppState } from '../../hooks/useAppState';
import type { BloodType } from '../../types/domain';
import { formatDate, getDaysUntilNextDonation, getNextDonationDate } from '../../utils/date';

const bloodTypes: BloodType[] = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'];

export const ProfileScreen: React.FC = () => {
  const navigate = useNavigate();
  const { user, updateProfile } = useAppState();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    city: '',
    bloodType: '' as BloodType | '',
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSaving, setIsSaving] = useState(false);
  const [feedback, setFeedback] = useState('');

  useEffect(() => {
    if (!user || user.isGuest) {
      return;
    }

    setFormData({
      name: user.name,
      email: user.email,
      city: user.city,
      bloodType: user.bloodType ?? '',
    });
  }, [user]);

  const nextDonationInfo = useMemo(() => {
    if (!user?.lastDonationDate) {
      return {
        label: 'Disponível agora',
        helper: 'Nenhuma data anterior registrada no seu perfil.',
      };
    }

    const nextDonationDate = getNextDonationDate(user.lastDonationDate, user.gender);
    const daysUntilNextDonation = getDaysUntilNextDonation(user.lastDonationDate, user.gender);

    if (daysUntilNextDonation === 0) {
      return {
        label: 'Disponível agora',
        helper: `Liberado desde ${formatDate(nextDonationDate)}.`,
      };
    }

    return {
      label: formatDate(nextDonationDate),
      helper: `Faltam ${daysUntilNextDonation} dia${daysUntilNextDonation > 1 ? 's' : ''}.`,
    };
  }, [user?.lastDonationDate, user?.gender]);

  if (!user || user.isGuest) {
    return <Navigate to="/login?redirectTo=%2Fprofile" replace />;
  }

  const handleChange = (field: keyof typeof formData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    setFeedback('');
  };

  const validate = () => {
    const nextErrors: Record<string, string> = {};

    if (!formData.name.trim()) {
      nextErrors.name = 'Informe seu nome completo.';
    }

    if (!formData.email.includes('@')) {
      nextErrors.email = 'Digite um e-mail válido.';
    }

    if (!formData.city.trim()) {
      nextErrors.city = 'Informe a sua cidade.';
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSave = () => {
    if (!validate()) {
      return;
    }

    setIsSaving(true);

    window.setTimeout(() => {
      updateProfile({
        name: formData.name.trim(),
        email: formData.email.trim(),
        city: formData.city.trim(),
        bloodType: formData.bloodType || undefined,
      });
      setFeedback('Perfil atualizado e salvo neste dispositivo.');
      setIsSaving(false);
    }, 300);
  };

  return (
    <MainLayout title="Perfil">
      <div className="space-y-6">
        <section className="space-y-3">
          <div>
            <h2 className="h2 font-bold text-text-default">Meu impacto</h2>
            <p className="text-sm text-text-secondary">
              Acompanhe sua jornada de doação e mantenha seus dados atualizados.
            </p>
          </div>
          <ImpactSummary
            donationsCount={user.donationsCount}
            livesHelped={user.donationsCount * 4}
          />
          <div className="grid grid-cols-2 gap-3">
            <Card variant="default" className="space-y-1">
              <p className="text-xs font-semibold uppercase tracking-wide text-text-muted">
                Tipo sanguíneo
              </p>
              <p className="text-2xl font-bold text-primary">{user.bloodType ?? '--'}</p>
              <p className="text-xs text-text-secondary">Atualize para personalizar os alertas.</p>
            </Card>
            <Card variant="default" className="space-y-1">
              <div className="flex items-center gap-2 text-primary">
                <CalendarHeart className="h-4 w-4" aria-hidden="true" />
                <p className="text-xs font-semibold uppercase tracking-wide text-text-muted">
                  Próxima doação
                </p>
              </div>
              <p className="text-lg font-bold text-text-default">{nextDonationInfo.label}</p>
              <p className="text-xs text-text-secondary">{nextDonationInfo.helper}</p>
            </Card>
          </div>
        </section>

        <section className="space-y-3">
          <div>
            <h2 className="h2 font-bold text-text-default">Dados pessoais</h2>
            <p className="text-sm text-text-secondary">
              Edite seus dados para manter histórico, alertas e recomendações coerentes.
            </p>
          </div>

          <Card variant="default" className="space-y-4">
            <Input
              label="Nome"
              value={formData.name}
              onChange={(event) => handleChange('name', event.target.value)}
              error={errors.name}
              helperText="Nome exibido na Home e no perfil."
            />
            <Input
              label="E-mail"
              type="email"
              value={formData.email}
              onChange={(event) => handleChange('email', event.target.value)}
              error={errors.email}
              helperText="Usado para acessar sua conta e receber atualizações."
            />
            <Input
              label="Cidade"
              value={formData.city}
              onChange={(event) => handleChange('city', event.target.value)}
              error={errors.city}
              helperText="Ajuda a priorizar hemocentros e resultados próximos."
            />
            <Select
              label="Tipo sanguíneo"
              value={formData.bloodType}
              onChange={(event) => handleChange('bloodType', event.target.value)}
              placeholder="Selecione seu tipo"
              options={bloodTypes.map((type) => ({ value: type, label: type }))}
              helperText="Alterar este campo atualiza os alertas de estoque da Home."
            />

            {feedback && (
              <div
                className="rounded-card border border-success/30 bg-success/10 px-4 py-3"
                role="status"
                aria-live="polite"
              >
                <p className="text-sm font-medium text-text-default">{feedback}</p>
              </div>
            )}

            <Button variant="primary" size="md" onClick={handleSave} isLoading={isSaving}>
              Salvar alterações
            </Button>
          </Card>
        </section>

        <section className="space-y-3">
          <h2 className="h2 font-bold text-text-default">Acesso rápido</h2>
          <Card
            variant="clickable"
            onClick={() => navigate('/settings')}
            className="flex items-center justify-between gap-3"
          >
            <div className="flex items-center gap-3">
              <Settings2 className="h-5 w-5 text-primary" aria-hidden="true" />
              <div>
                <p className="font-semibold text-text-default">Configurações</p>
                <p className="text-sm text-text-secondary">
                  Gerencie suas notificações e o acesso à sua conta.
                </p>
              </div>
            </div>
            <ChevronRight className="h-5 w-5 text-text-muted" aria-hidden="true" />
          </Card>
          <Card
            variant="clickable"
            onClick={() => navigate('/faq')}
            className="flex items-center justify-between gap-3"
          >
            <div className="flex items-center gap-3">
              <HeartHandshake className="h-5 w-5 text-primary" aria-hidden="true" />
              <div>
                <p className="font-semibold text-text-default">FAQ e orientações</p>
                <p className="text-sm text-text-secondary">
                  Veja requisitos, preparo e o que levar no dia da doação.
                </p>
              </div>
            </div>
            <ChevronRight className="h-5 w-5 text-text-muted" aria-hidden="true" />
          </Card>
          <Card variant="default" className="flex items-start gap-3">
            <LogOut className="mt-0.5 h-5 w-5 text-text-muted" aria-hidden="true" />
            <p className="text-sm text-text-secondary">
              O logout fica disponível em Configurações para evitar saídas acidentais.
            </p>
          </Card>
        </section>
      </div>
    </MainLayout>
  );
};
