import { createContext, useState, type ReactNode } from 'react';
import type {
  UserProfile,
  Appointment,
  AppNotification,
  AppPreferences,
  ScreeningAnswer,
  ScreeningDraft,
  ScreeningResult,
} from '../../types/domain';
import { mockGuestUser, mockUser } from '../../data/mockUser';
import { mockAppointments } from '../../data/mockAppointments';
import { mockNotifications } from '../../data/mockNotifications';

const STORAGE_KEYS = {
  user: 'user',
  onboardingDone: 'onboardingDone',
  appointments: 'appointments',
  notificationsRead: 'notificationsRead',
  preferences: 'preferences',
  screeningDraft: 'screeningDraft',
} as const;

interface AppState {
  user: UserProfile | null;
  isOnboardingDone: boolean;
  appointments: Appointment[];
  notifications: AppNotification[];
  preferences: AppPreferences;
  screeningDraft?: ScreeningDraft;
}

interface CreateAppointmentInput {
  hemocenterId: string;
  slotId: string;
  date: string;
  time: string;
  screeningResult: ScreeningResult;
}

interface AppContextType extends AppState {
  loginMock: (email: string, password: string) => void;
  logout: () => void;
  loginAsGuest: () => void;
  updateProfile: (profile: Partial<UserProfile>) => void;
  completeOnboarding: () => void;
  saveScreeningDraft: (
    hemocenterId: string,
    answers: ScreeningAnswer[],
    result?: ScreeningResult
  ) => void;
  clearScreeningDraft: () => void;
  createAppointment: (input: CreateAppointmentInput) => Appointment | null;
  cancelAppointment: (id: string) => void;
  markNotificationAsRead: (id: string) => void;
  updatePreferences: (preferences: Partial<AppPreferences>) => void;
}

// eslint-disable-next-line react-refresh/only-export-components
export const AppContext = createContext<AppContextType | undefined>(undefined);

const safeParse = <T,>(value: string | null, fallback: T): T => {
  if (!value) return fallback;

  try {
    return JSON.parse(value) as T;
  } catch {
    return fallback;
  }
};

const loadInitialState = (): AppState => {
  const user = safeParse<UserProfile | null>(localStorage.getItem(STORAGE_KEYS.user), null);
  const isOnboardingDone = localStorage.getItem(STORAGE_KEYS.onboardingDone) === 'true';
  const appointments = safeParse<Appointment[]>(
    localStorage.getItem(STORAGE_KEYS.appointments),
    mockAppointments
  );
  const notificationsRead = safeParse<string[]>(
    localStorage.getItem(STORAGE_KEYS.notificationsRead),
    []
  );
  const screeningDraft = safeParse<ScreeningDraft | undefined>(
    localStorage.getItem(STORAGE_KEYS.screeningDraft),
    undefined
  );
  const preferences = safeParse<AppPreferences>(localStorage.getItem(STORAGE_KEYS.preferences), {
    notificationsEnabled: true,
  });

  const notifications = mockNotifications.map((notification) => ({
    ...notification,
    read: notificationsRead.includes(notification.id) || notification.read,
  }));

  return {
    user,
    isOnboardingDone,
    appointments,
    notifications,
    preferences,
    screeningDraft,
  };
};

const persistAppointments = (appointments: Appointment[]) => {
  localStorage.setItem(STORAGE_KEYS.appointments, JSON.stringify(appointments));
};

export const AppStateProvider = ({ children }: { children: ReactNode }) => {
  const [state, setState] = useState<AppState>(loadInitialState);

  const loginMock = (email: string) => {
    const newUser = { ...mockUser, email, isGuest: false };
    setState((prev) => ({ ...prev, user: newUser }));
    localStorage.setItem(STORAGE_KEYS.user, JSON.stringify(newUser));
  };

  const logout = () => {
    setState((prev) => ({ ...prev, user: null, screeningDraft: undefined }));
    localStorage.removeItem(STORAGE_KEYS.user);
    localStorage.removeItem(STORAGE_KEYS.screeningDraft);
  };

  const loginAsGuest = () => {
    setState((prev) => ({ ...prev, user: mockGuestUser, screeningDraft: undefined }));
    localStorage.setItem(STORAGE_KEYS.user, JSON.stringify(mockGuestUser));
    localStorage.removeItem(STORAGE_KEYS.screeningDraft);
  };

  const updateProfile = (profile: Partial<UserProfile>) => {
    setState((prev) => {
      if (!prev.user) return prev;

      const updatedUser = { ...prev.user, ...profile };
      localStorage.setItem(STORAGE_KEYS.user, JSON.stringify(updatedUser));

      return {
        ...prev,
        user: updatedUser,
      };
    });
  };

  const completeOnboarding = () => {
    setState((prev) => ({ ...prev, isOnboardingDone: true }));
    localStorage.setItem(STORAGE_KEYS.onboardingDone, 'true');
  };

  const saveScreeningDraft = (
    hemocenterId: string,
    answers: ScreeningAnswer[],
    result?: ScreeningResult
  ) => {
    const draft: ScreeningDraft = {
      hemocenterId,
      answers,
      result,
      completedAt: result ? new Date().toISOString() : undefined,
    };

    setState((prev) => ({
      ...prev,
      screeningDraft: draft,
    }));
    localStorage.setItem(STORAGE_KEYS.screeningDraft, JSON.stringify(draft));
  };

  const clearScreeningDraft = () => {
    setState((prev) => ({ ...prev, screeningDraft: undefined }));
    localStorage.removeItem(STORAGE_KEYS.screeningDraft);
  };

  const createAppointment = (input: CreateAppointmentInput): Appointment | null => {
    if (!state.user || state.user.isGuest || !input.screeningResult.eligible) {
      return null;
    }

    const now = new Date().toISOString();
    const appointment: Appointment = {
      id: `apt-${Date.now()}`,
      userId: state.user.id,
      hemocenterId: input.hemocenterId,
      slotId: input.slotId,
      date: input.date,
      time: input.time,
      status: 'scheduled',
      screeningResult: input.screeningResult,
      createdAt: now,
      updatedAt: now,
    };

    setState((prev) => {
      const updatedAppointments = [...prev.appointments, appointment];
      persistAppointments(updatedAppointments);

      return {
        ...prev,
        appointments: updatedAppointments,
        screeningDraft: undefined,
      };
    });
    localStorage.removeItem(STORAGE_KEYS.screeningDraft);

    return appointment;
  };

  const cancelAppointment = (id: string) => {
    setState((prev) => {
      const updatedAppointments: Appointment[] = prev.appointments.map((appointment) =>
        appointment.id === id
          ? {
              ...appointment,
              status: 'cancelled' as const,
              updatedAt: new Date().toISOString(),
            }
          : appointment
      );

      persistAppointments(updatedAppointments);

      return {
        ...prev,
        appointments: updatedAppointments,
      };
    });
  };

  const markNotificationAsRead = (id: string) => {
    setState((prev) => {
      const updatedNotifications = prev.notifications.map((notification) =>
        notification.id === id ? { ...notification, read: true } : notification
      );

      const notificationsRead = safeParse<string[]>(
        localStorage.getItem(STORAGE_KEYS.notificationsRead),
        []
      );

      if (!notificationsRead.includes(id)) {
        notificationsRead.push(id);
        localStorage.setItem(STORAGE_KEYS.notificationsRead, JSON.stringify(notificationsRead));
      }

      return {
        ...prev,
        notifications: updatedNotifications,
      };
    });
  };

  const updatePreferences = (preferences: Partial<AppPreferences>) => {
    setState((prev) => {
      const updatedPreferences = {
        ...prev.preferences,
        ...preferences,
      };

      localStorage.setItem(STORAGE_KEYS.preferences, JSON.stringify(updatedPreferences));

      return {
        ...prev,
        preferences: updatedPreferences,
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
    updatePreferences,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};
