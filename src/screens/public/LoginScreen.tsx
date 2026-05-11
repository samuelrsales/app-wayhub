import React, { useState } from 'react';
import { TriangleAlert } from 'lucide-react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { Button } from '../../components/ui/Button';
import { AppLogo } from '../../components/ui/AppLogo';
import { Input } from '../../components/ui/Input';
import { TopBar } from '../../components/ui/TopBar';
import { useAppState } from '../../hooks/useAppState';

export const LoginScreen: React.FC = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { loginMock, loginAsGuest } = useAppState();
  const [email, setEmail] = useState('joao@example.com');
  const [password, setPassword] = useState('senha123');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const redirectTo = searchParams.get('redirectTo') || '/home';

  const handleLogin = async () => {
    setError('');
    if (!email) {
      setError('Por favor, informe seu e-mail');
      return;
    }
    if (!password) {
      setError('Por favor, informe sua senha');
      return;
    }

    setLoading(true);
    setTimeout(() => {
      loginMock(email, password);
      navigate(redirectTo);
      setLoading(false);
    }, 500);
  };

  const handleGuestAccess = () => {
    loginAsGuest();
    navigate('/home');
  };

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <TopBar
        title="Login"
        showBackButton={false}
      />

      <div className="mx-auto flex-1 flex w-full max-w-[420px] flex-col justify-center px-6 py-8">
        {/* Logo/Title */}
        <div className="text-center mb-8">
          <AppLogo className="mx-auto w-[250px] max-w-full" />
          <p className="text-text-secondary">Faça login para continuar</p>
        </div>

        {/* Error Message */}
        {error && (
          <div className="bg-error/10 border border-error rounded-lg p-3 mb-6 flex gap-2">
            <TriangleAlert className="h-4 w-4 shrink-0 text-error mt-0.5" aria-hidden="true" />
            <p className="text-sm text-error">{error}</p>
          </div>
        )}

        {/* Form */}
        <div className="space-y-4 mb-6">
          <Input
            label="E-mail"
            type="email"
            placeholder="seu@email.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            disabled={loading}
          />
          <Input
            label="Senha"
            type="password"
            placeholder="••••••••"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            disabled={loading}
          />
        </div>

        {/* Links */}
        <div className="text-right mb-8">
          <button
            onClick={() => navigate('/forgot-password')}
            className="text-sm text-primary hover:text-primary-dark font-semibold transition-colors"
          >
            Esqueceu a senha?
          </button>
        </div>

        {/* Buttons */}
        <div className="space-y-3">
          <Button
            variant="primary"
            size="md"
            onClick={handleLogin}
            isLoading={loading}
            fullWidth
          >
            Entrar
          </Button>
          <Button
            variant="outline"
            size="md"
            onClick={() =>
              navigate(
                redirectTo !== '/home'
                  ? `/register?redirectTo=${encodeURIComponent(redirectTo)}`
                  : '/register'
              )
            }
            fullWidth
            disabled={loading}
          >
            Criar conta
          </Button>
          <Button
            variant="ghost"
            size="md"
            onClick={handleGuestAccess}
            fullWidth
            disabled={loading}
          >
            Continuar como visitante
          </Button>
        </div>

        {/* Help text */}
        <p className="text-xs text-text-muted text-center mt-8">
          Demo: use joao@example.com / senha123
        </p>
      </div>
    </div>
  );
};
