import { createBrowserRouter } from 'react-router-dom';
import { RootLayout } from './RootLayout';
import { RootRedirect } from './RootRedirect';
import { OnboardingScreen } from '../screens/public/OnboardingScreen';
import { LoginScreen } from '../screens/public/LoginScreen';
import { RegisterScreen } from '../screens/public/RegisterScreen';
import { ForgotPasswordScreen } from '../screens/public/ForgotPasswordScreen';
import { HomeScreen } from '../screens/main/HomeScreen';
import { SearchScreen } from '../screens/main/SearchScreen';
import { HistoryScreen } from '../screens/main/HistoryScreen';
import { ProfileScreen } from '../screens/main/ProfileScreen';
import {
  StocksScreen,
  HemocenterDetailScreen,
  ScreeningScreen,
  ScheduleScreen,
  ScheduleSuccessScreen,
  NotificationsScreen,
  SettingsScreen,
  FAQScreen,
  NotFoundScreen,
} from '../screens/main/OtherScreens';

export const router = createBrowserRouter([
  {
    element: <RootLayout />,
    errorElement: <NotFoundScreen />,
    children: [
      // Root redirect - handles auth and onboarding logic
      { path: '/', element: <RootRedirect /> },

      // Public routes
      { path: '/onboarding', element: <OnboardingScreen /> },
      { path: '/login', element: <LoginScreen /> },
      { path: '/register', element: <RegisterScreen /> },
      { path: '/forgot-password', element: <ForgotPasswordScreen /> },
      { path: '/faq', element: <FAQScreen /> },

      // Main routes
      { path: '/home', element: <HomeScreen /> },
      { path: '/stocks', element: <StocksScreen /> },
      { path: '/search', element: <SearchScreen /> },
      { path: '/hemocenter/:id', element: <HemocenterDetailScreen /> },
      { path: '/screening/:hemocenterId', element: <ScreeningScreen /> },
      { path: '/schedule/:hemocenterId', element: <ScheduleScreen /> },
      { path: '/schedule/success/:appointmentId', element: <ScheduleSuccessScreen /> },
      { path: '/history', element: <HistoryScreen /> },
      { path: '/notifications', element: <NotificationsScreen /> },
      { path: '/profile', element: <ProfileScreen /> },
      { path: '/settings', element: <SettingsScreen /> },

      // 404
      { path: '*', element: <NotFoundScreen /> },
    ],
  },
]);
