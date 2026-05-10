import { createContext, useContext, useState, ReactNode } from 'react';
import type {
  UserProfile,
  Appointment,
  AppNotification,
  ScreeningAnswer,
  ScreeningResult,
} from '../../types/domain';
import { mockGuestUser, mockUser } from '../../data/mockUser';
import { mockAppointments, mockNotifications } from '../../data/mockAppointments';

interface AppState {
  user: UserProfile | null;
  isOnboardingDone: boolean;
  appointments: Appointment[];
  notifications: AppNotification[];
  screeningDraft?: {
    hemocenterId: string;
    answers: ScreeningAnswer[];
    result?: ScreeningResult;
  };
}

interface AppContextType extends AppState {
  loginMock: (email: string, password: string) => void;
  logout: () => void;
  loginAsGuest: () => void;
  updateProfile: (profile: Partial<UserProfile>) => void;
  completeOnboarding: () => void;
  saveScreeningDraft: (hemocenterId: string, answers: ScreeningAnswer[], result?: ScreeningResult) => void;
  clearScreeningDraft: () => void;
  createAppointment: (appointment: Appointment) => void;
  cancelAppointment: (id: string) => void;
  markNotificationAsRead: (id: string) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

// Função auxiliar para carregar estado do localStorage
const loadInitialState = (): AppState => {
  const user = localStorage.getItem('user')
    ? JSON.parse(localStorage.getItem('user')!)
    : null;

  const isOnboardingDone = localStorage.getItem('onboardingDone') === 'true';

  const appointments = localStorage.getItem('appointments')
    ? JSON.parse(localStorage.getItem('appointments')!)
    : mockAppointments;

  const notificationsRead = localStorage.getItem('notificationsRead')
    ? JSON.parse(localStorage.getItem('notificationsRead')!)
    : [];

  // Marca notificações como lidas se estiverem na lista
  const notifications = mockNotifications.map((n) => ({
    ...n,
    read: notificationsRead.includes(n.id) || n.read,
  }));

  return {
    user,
    isOnboardingDone,
    appointments,
    notifications,
  };
};

export const AppStateProvider = ({ children }: { children: ReactNode }) => {
  const [state, setState] = useState<AppState>(loadInitialState);

  const loginMock = (email: string) => {
    const newUser = { ...mockUser, email };
    setState((prev) => ({ ...prev, user: newUser }));
    localStorage.setItem('user', JSON.stringify(newUser));
  };

  const logout = () => {
    setState((prev) => ({ ...prev, user: null }));
    localStorage.removeItem('user');
  };

  const loginAsGuest = () => {
    setState((prev) => ({ ...prev, user: mockGuestUser }));
    localStorage.setItem('user', JSON.stringify(mockGuestUser));
  };

  const updateProfile = (profile: Partial<UserProfile>) => {
    if (!state.user) return;
    const updated = { ...state.user, ...profile };
    setState((prev) => ({ ...prev, user: updated }));
    localStorage.setItem('user', JSON.stringify(updated));
  };

  const completeOnboarding = () => {
    setState((prev) => ({ ...prev, isOnboardingDone: true }));
    localStorage.setItem('onboardingDone', 'true');
  };

  const saveScreeningDraft = (
    hemocenterId: string,
    answers: ScreeningAnswer[],
    result?: ScreeningResult
  ) => {
    setState((prev) => ({
      ...prev,
      screeningDraft: { hemocenterId, answers, result },
    }));
  };

  const clearScreeningDraft = () => {
    setState((prev) => ({ ...prev, screeningDraft: undefined }));
  };

  const createAppointment = (appointment: Appointment) => {
    setState((prev) => {
      const updated = [...prev.appointments, appointment];
      localStorage.setItem('appointments', JSON.stringify(updated));
      return {
        ...prev,
        appointments: updated,
      };
    });
  };

  const cancelAppointment = (id: string) => {
    setState((prev) => {
      const updated = prev.appointments.filter((a) => a.id !== id);
      localStorage.setItem('appointments', JSON.stringify(updated));
      return {
        ...prev,
        appointments: updated,
      };
    });
  };

  const markNotificationAsRead = (id: string) => {
    setState((prev) => {
      const updated = prev.notifications.map((n) =>
        n.id === id ? { ...n, read: true } : n
      );

      // Persiste o ID da notificação lida
      const notificationsRead = JSON.parse(localStorage.getItem('notificationsRead') || '[]');
      if (!notificationsRead.includes(id)) {
        notificationsRead.push(id);
        localStorage.setItem('notificationsRead', JSON.stringify(notificationsRead));
      }

      return {
        ...prev,
        notifications: updated,
      };
    });
  };

  const value: AppContextType = {
    ...state,
    loginMock,
    logout,
    loginAsGuest,
    updateProfile,
    completeOnboarding,
    saveScreeningDraft,
    clearScreeningDraft,
    createAppointment,
    cancelAppointment,
    markNotificationAsRead,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};

export const useAppState = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useAppState must be used within AppStateProvider');
  }
  return context;
};
