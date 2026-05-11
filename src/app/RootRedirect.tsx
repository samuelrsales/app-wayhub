import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppState } from '../hooks/useAppState';

/**
 * Componente que redireciona a raiz (/) baseado no estado de autenticação e onboarding
 * - Sem login → /login
 * - Com login + sem onboarding → /onboarding
 * - Com login + com onboarding → /home
 */
export const RootRedirect = () => {
  const navigate = useNavigate();
  const { user, isOnboardingDone } = useAppState();

  useEffect(() => {
    // Se não tem usuário, vai para login
    if (!user) {
      navigate('/login', { replace: true });
      return;
    }

    // Se tem usuário mas não fez onboarding, vai para onboarding
    if (!isOnboardingDone) {
      navigate('/onboarding', { replace: true });
      return;
    }

    // Se tem usuário e fez onboarding, vai para home
    navigate('/home', { replace: true });
  }, [user, isOnboardingDone, navigate]);

  // Renderiza vazio enquanto redireciona
  return null;
};
