import { createBrowserRouter } from 'react-router-dom';

// Layout placeholder
const PagePlaceholder = ({ title }: { title: string }) => (
  <div className="flex flex-col items-center justify-center min-h-screen bg-background">
    <div className="text-center">
      <h1 className="h1 font-bold text-primary mb-4">{title}</h1>
      <p className="text-text-secondary">Esta tela será implementada em breve</p>
    </div>
  </div>
);

// Placeholder pages
const OnboardingPage = () => <PagePlaceholder title="🎯 Onboarding" />;
const LoginPage = () => <PagePlaceholder title="🔐 Login" />;
const RegisterPage = () => <PagePlaceholder title="✍️ Cadastro" />;
const ForgotPasswordPage = () => <PagePlaceholder title="🔑 Recuperar Senha" />;
const HomePage = () => <PagePlaceholder title="🏠 Home" />;
const StocksPage = () => <PagePlaceholder title="🩸 Estoques" />;
const SearchPage = () => <PagePlaceholder title="🔍 Buscar Hemocentro" />;
const HemocenterDetailPage = () => <PagePlaceholder title="🏥 Detalhe Hemocentro" />;
const ScreeningPage = () => <PagePlaceholder title="❓ Pré-triagem" />;
const SchedulePage = () => <PagePlaceholder title="📅 Agendamento" />;
const ScheduleSuccessPage = () => <PagePlaceholder title="✅ Agendamento Confirmado" />;
const HistoryPage = () => <PagePlaceholder title="📋 Histórico" />;
const NotificationsPage = () => <PagePlaceholder title="🔔 Notificações" />;
const ProfilePage = () => <PagePlaceholder title="👤 Perfil" />;
const SettingsPage = () => <PagePlaceholder title="⚙️ Configurações" />;
const FAQPage = () => <PagePlaceholder title="❓ FAQ" />;
const NotFoundPage = () => <PagePlaceholder title="404 - Página Não Encontrada" />;

export const router = createBrowserRouter([
  { path: '/onboarding', element: <OnboardingPage /> },
  { path: '/login', element: <LoginPage /> },
  { path: '/register', element: <RegisterPage /> },
  { path: '/forgot-password', element: <ForgotPasswordPage /> },
  { path: '/home', element: <HomePage /> },
  { path: '/', element: <HomePage /> },
  { path: '/stocks', element: <StocksPage /> },
  { path: '/search', element: <SearchPage /> },
  { path: '/hemocenter/:id', element: <HemocenterDetailPage /> },
  { path: '/screening/:hemocenterId', element: <ScreeningPage /> },
  { path: '/schedule/:hemocenterId', element: <SchedulePage /> },
  { path: '/schedule/success/:appointmentId', element: <ScheduleSuccessPage /> },
  { path: '/history', element: <HistoryPage /> },
  { path: '/notifications', element: <NotificationsPage /> },
  { path: '/profile', element: <ProfilePage /> },
  { path: '/settings', element: <SettingsPage /> },
  { path: '/faq', element: <FAQPage /> },
  { path: '*', element: <NotFoundPage /> },
]);
