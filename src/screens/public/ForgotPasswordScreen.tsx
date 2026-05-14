import React, { useState } from 'react';
import { TriangleAlert } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { TopBar } from '../../components/ui/TopBar';

type Step = 'email' | 'code' | 'password';

export const ForgotPasswordScreen: React.FC = () => {
  const navigate = useNavigate();
  const [step, setStep] = useState<Step>('email');
  const [email, setEmail] = useState('');
  const [code, setCode] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSendCode = async () => {
    setError('');
    if (!email.includes('@')) {
      setError('Por favor, informe um e-mail válido');
      return;
    }

    setLoading(true);
    setTimeout(() => {
      setStep('code');
      setLoading(false);
    }, 500);
  };

  const handleVerifyCode = async () => {
    setError('');
    if (code.length !== 4) {
      setError('Código deve ter 4 dígitos');
      return;
    }

    setLoading(true);
    setTimeout(() => {
      setStep('password');
      setLoading(false);
    }, 500);
  };

  const handleResetPassword = async () => {
    setError('');
    if (newPassword.length < 6) {
      setError('Senha deve ter pelo menos 6 caracteres');
      return;
    }

    if (newPassword !== confirmPassword) {
      setError('Senhas não conferem');
      return;
    }

    setLoading(true);
    setTimeout(() => {
      // Simulação concluída
      navigate('/login', { 
        state: { message: 'Senha resetada com sucesso! Faça login com sua nova senha.' } 
      });
      setLoading(false);
    }, 500);
  };

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <TopBar
        title={
          step === 'email'
            ? 'Recuperar senha'
            : step === 'code'
              ? 'Verificar código'
              : 'Nova senha'
        }
        onBack={() => {
          if (step !== 'email') {
            setStep('email');
          } else {
            navigate('/login');
          }
        }}
      />

      <div className="mx-auto flex-1 flex w-full max-w-[420px] flex-col justify-center px-6 py-8">
        {error && (
          <div className="bg-error/10 border border-error rounded-lg p-3 mb-6 flex gap-2">
            <TriangleAlert className="h-4 w-4 shrink-0 text-error mt-0.5" aria-hidden="true" />
            <p className="text-sm text-error">{error}</p>
          </div>
        )}

        {step === 'email' && (
          <div className="space-y-6">
            <div>
              <h2 className="h2 font-bold text-primary mb-2">Recupere sua senha</h2>
              <p className="text-text-secondary">
                Informe o e-mail associado à sua conta
              </p>
            </div>

            <Input
              label="E-mail"
              type="email"
              placeholder="seu@email.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              disabled={loading}
            />

            <Button
              variant="primary"
              size="md"
              onClick={handleSendCode}
              isLoading={loading}
              fullWidth
            >
              Enviar código
            </Button>
          </div>
        )}

        {step === 'code' && (
          <div className="space-y-6">
            <div>
              <h2 className="h2 font-bold text-primary mb-2">Verificar código</h2>
              <p className="text-text-secondary">
                Enviamos um código de 4 dígitos para {email}
              </p>
            </div>

            <Input
              label="Código de verificação"
              placeholder="0000"
              value={code}
              onChange={(e) => {
                const val = e.target.value.replace(/\D/g, '').slice(0, 4);
                setCode(val);
              }}
              maxLength={4}
              disabled={loading}
            />

            <Button
              variant="primary"
              size="md"
              onClick={handleVerifyCode}
              isLoading={loading}
              fullWidth
            >
              Verificar código
            </Button>

            <p className="text-xs text-text-muted text-center">
              Use o código de 4 dígitos enviado para continuar
            </p>
          </div>
        )}

        {step === 'password' && (
          <div className="space-y-6">
            <div>
              <h2 className="h2 font-bold text-primary mb-2">Criar nova senha</h2>
              <p className="text-text-secondary">
                Informe uma nova senha para sua conta
              </p>
            </div>

            <Input
              label="Nova senha"
              type="password"
              placeholder="••••••••"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              disabled={loading}
              helperText="Mínimo 6 caracteres"
            />

            <Input
              label="Confirmar senha"
              type="password"
              placeholder="••••••••"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              disabled={loading}
            />

            <Button
              variant="primary"
              size="md"
              onClick={handleResetPassword}
              isLoading={loading}
              fullWidth
            >
              Resetar senha
            </Button>
          </div>
        )}
      </div>
    </div>
  );
};
