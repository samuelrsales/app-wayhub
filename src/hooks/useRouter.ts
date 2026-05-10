import { useNavigate } from 'react-router-dom';
import { useAppState } from '../app/providers/AppStateProvider';

export const useRouter = () => {
  const navigate = useNavigate();
  return { push: navigate };
};

export const useGuardRoute = (requiresAuth: boolean = true) => {
  const { user } = useAppState();
  const navigate = useNavigate();

  if (requiresAuth && !user) {
    navigate('/login');
    return false;
  }

  return true;
};
