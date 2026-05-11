import { useEffect } from 'react';
import { useNavigate, useLocation, Outlet } from 'react-router-dom';
import { useAppState } from '../hooks/useAppState';

export const RootLayout = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { user, isOnboardingDone } = useAppState();

  useEffect(() => {
    // Rotas públicas que não precisam de autenticação ou onboarding
    const publicAuthRoutes = ['/login', '/register', '/forgot-password', '/faq'];
    const isPublicAuthRoute = publicAuthRoutes.includes(location.pathname);

    // Rota de onboarding - requer user mas não requer onboarding completo
    const isOnboardingRoute = location.pathname === '/onboarding';

    // Se está em rota pública de auth, deixa passar (sem restrição)
    if (isPublicAuthRoute) {
      return;
    }

    // Se está em onboarding
    if (isOnboardingRoute) {
      // Se não tem user, redireciona para login
      if (!user) {
        navigate('/login', { replace: true });
        return;
      }
      // Se já completou onboarding, redireciona para home
      if (isOnboardingDone) {
        navigate('/home', { replace: true });
        return;
      }
      // Se tem user e não completou onboarding, deixa passar
      return;
    }

    // Para todas as outras rotas (home, stocks, etc)
    // Precisa ter user logado E onboarding completo
    if (!user) {
      navigate('/login', { replace: true });
      return;
    }

    if (!isOnboardingDone) {
      navigate('/onboarding', { replace: true });
      return;
    }
  }, [user, isOnboardingDone, location.pathname, navigate]);

  return <Outlet />;
};
