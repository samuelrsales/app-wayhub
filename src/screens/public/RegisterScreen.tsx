import React, { useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { Button } from '../../components/ui/Button';
import { AppLogo } from '../../components/ui/AppLogo';
import { Input } from '../../components/ui/Input';
import { TopBar } from '../../components/ui/TopBar';
import { useAppState } from '../../hooks/useAppState';
import type { BloodType } from '../../types/domain';

const bloodTypes: BloodType[] = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'];

export const RegisterScreen: React.FC = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { loginMock, updateProfile } = useAppState();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    city: '',
    bloodType: '' as BloodType | '',
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(false);
  const redirectTo = searchParams.get('redirectTo') || '/home';

  const validateForm = (): boolean => {
    const newErrors: Record<string, string> = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Nome é obrigatório';
    }

    if (!formData.email.includes('@')) {
      newErrors.email = 'E-mail inválido';
    }

    if (formData.password.length < 6) {
      newErrors.password = 'Senha deve ter pelo menos 6 caracteres';
    }

    if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = 'Senhas não conferem';
    }

    if (!formData.city.trim()) {
      newErrors.city = 'Cidade é obrigatória';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleRegister = async () => {
    if (!validateForm()) {
      return;
    }

    setLoading(true);
    setTimeout(() => {
      // Cria login mockado
      loginMock(formData.email, formData.password);

      // Atualiza perfil com dados cadastrados
      updateProfile({
        name: formData.name,
        city: formData.city,
        bloodType: (formData.bloodType as BloodType) || undefined,
      });

      navigate(redirectTo);
      setLoading(false);
    }, 500);
  };

  return (
    <div className="min-h-screen bg-background flex flex-col pb-20">
      <TopBar
        title="Criar conta"
        onBack={() => navigate('/login')}
      />

      <div className="flex-1 px-6 py-6">
        {/* Title */}
        <div className="mb-8 text-center">
          <AppLogo className="mx-auto w-[240px] max-w-full" />
          <p className="text-text-secondary">Preencha seus dados para começar a salvar vidas</p>
        </div>

        {/* Form */}
        <div className="space-y-4">
          <Input
            label="Nome completo"
            placeholder="Seu nome"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            error={errors.name}
            disabled={loading}
          />

          <Input
            label="E-mail"
            type="email"
            placeholder="seu@email.com"
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            error={errors.email}
            disabled={loading}
          />

          <Input
            label="Senha"
            type="password"
            placeholder="••••••••"
            value={formData.password}
            onChange={(e) => setFormData({ ...formData, password: e.target.value })}
            error={errors.password}
            disabled={loading}
            helperText="Mínimo 6 caracteres"
          />

          <Input
            label="Confirmar senha"
            type="password"
            placeholder="••••••••"
            value={formData.confirmPassword}
            onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
            error={errors.confirmPassword}
            disabled={loading}
          />

          <Input
            label="Cidade"
            placeholder="Sua cidade"
            value={formData.city}
            onChange={(e) => setFormData({ ...formData, city: e.target.value })}
            error={errors.city}
            disabled={loading}
          />

          {/* Blood Type Select */}
          <div>
            <label className="block text-sm font-semibold text-text-default mb-2">
              Tipo sanguíneo (opcional)
            </label>
            <select
              value={formData.bloodType}
              onChange={(e) => setFormData({ ...formData, bloodType: e.target.value as BloodType | '' })}
              disabled={loading}
              className="w-full px-4 h-14 rounded-button border border-border bg-surface text-base font-sans focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all"
            >
              <option value="">Selecione um tipo</option>
              {bloodTypes.map((type) => (
                <option key={type} value={type}>
                  {type}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Terms */}
        <p className="text-xs text-text-muted mt-6 text-center">
          Ao criar uma conta, você concorda com nossos{' '}
          <button className="text-primary font-semibold hover:text-primary-dark">
            Termos de Serviço
          </button>
        </p>
      </div>

      {/* Bottom action */}
      <div className="fixed bottom-0 left-0 right-0 bg-surface border-t border-border px-6 py-4 space-y-3 safe-area-bottom">
        <Button
          variant="primary"
          size="md"
          onClick={handleRegister}
          isLoading={loading}
          fullWidth
        >
          Criar conta
        </Button>
        <Button
          variant="ghost"
          size="md"
          onClick={() =>
            navigate(
              redirectTo !== '/home'
                ? `/login?redirectTo=${encodeURIComponent(redirectTo)}`
                : '/login'
            )
          }
          fullWidth
          disabled={loading}
        >
          Voltar ao login
        </Button>
      </div>
    </div>
  );
};
