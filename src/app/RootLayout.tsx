import { useEffect } from 'react';
import { useNavigate, useLocation, Outlet } from 'react-router-dom';
import { useAppState } from '../hooks/useAppState';

export const RootLayout = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { isOnboardingDone } = useAppState();

  // Public paths that don't require onboarding
  const publicPaths = ['/login', '/register', '/forgot-password', '/faq', '/onboarding'];
  const isPublicPath = publicPaths.includes(location.pathname);

  useEffect(() => {
    // If onboarding not done and not on public path, redirect to onboarding
    if (!isOnboardingDone && !isPublicPath && location.pathname !== '/home') {
      navigate('/onboarding', { replace: true });
    }

    // If onboarding is done and on onboarding page, redirect to login
    if (isOnboardingDone && location.pathname === '/onboarding') {
      navigate('/login', { replace: true });
    }
  }, [isOnboardingDone, location.pathname, isPublicPath, navigate]);

  return <Outlet />;
};
