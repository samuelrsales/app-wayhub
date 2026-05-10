import React from 'react';
import { Card } from '../../components/ui/Card';
import { TopBar } from '../../components/ui/TopBar';
import { useNavigate } from 'react-router-dom';
import { BottomNav } from '../../components/ui/BottomNav';

export const StocksScreen: React.FC = () => {
  const navigate = useNavigate();

  const navItems = [
    { label: 'Início', path: '/home', icon: '🏠' },
    { label: 'Buscar', path: '/search', icon: '🔍' },
    { label: 'Agenda', path: '/history', icon: '📅' },
    { label: 'Perfil', path: '/profile', icon: '👤' },
  ];

  return (
    <div className="min-h-screen bg-background pb-24 flex flex-col">
      <TopBar
        title="Estoques"
        onBack={() => navigate('/home')}
      />

      <div className="flex-1 px-6 py-6">
        <div className="space-y-6">
          <div>
            <h2 className="h2 font-bold text-text-default mb-3">Estoques de sangue</h2>
            <Card variant="default">
              <p className="text-text-secondary">
                Esta tela será implementada em breve
              </p>
            </Card>
          </div>
        </div>
      </div>

      <BottomNav items={navItems} />
    </div>
  );
};

export const HemocenterDetailScreen: React.FC = () => {
  const navigate = useNavigate();

  const navItems = [
    { label: 'Início', path: '/home', icon: '🏠' },
    { label: 'Buscar', path: '/search', icon: '🔍' },
    { label: 'Agenda', path: '/history', icon: '📅' },
    { label: 'Perfil', path: '/profile', icon: '👤' },
  ];

  return (
    <div className="min-h-screen bg-background pb-24 flex flex-col">
      <TopBar
        title="Detalhes"
        onBack={() => navigate(-1)}
      />

      <div className="flex-1 px-6 py-6">
        <div className="space-y-6">
          <div>
            <h2 className="h2 font-bold text-text-default mb-3">Detalhes do hemocentro</h2>
            <Card variant="default">
              <p className="text-text-secondary">
                Esta tela será implementada em breve
              </p>
            </Card>
          </div>
        </div>
      </div>

      <BottomNav items={navItems} />
    </div>
  );
};

export const ScreeningScreen: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-background pb-24 flex flex-col">
      <TopBar
        title="Pré-triagem"
        onBack={() => navigate(-1)}
      />

      <div className="flex-1 px-6 py-6">
        <div className="space-y-6">
          <div>
            <h2 className="h2 font-bold text-text-default mb-3">Pré-triagem</h2>
            <Card variant="default">
              <p className="text-text-secondary">
                Esta tela será implementada em breve
              </p>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export const ScheduleScreen: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-background pb-24 flex flex-col">
      <TopBar
        title="Agendar"
        onBack={() => navigate(-1)}
      />

      <div className="flex-1 px-6 py-6">
        <div className="space-y-6">
          <div>
            <h2 className="h2 font-bold text-text-default mb-3">Agendar doação</h2>
            <Card variant="default">
              <p className="text-text-secondary">
                Esta tela será implementada em breve
              </p>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export const ScheduleSuccessScreen: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-background pb-24 flex flex-col">
      <TopBar
        title="Sucesso"
        onBack={() => navigate('/home')}
      />

      <div className="flex-1 px-6 py-6">
        <div className="space-y-6">
          <div>
            <h2 className="h2 font-bold text-text-default mb-3">Agendamento confirmado</h2>
            <Card variant="default">
              <p className="text-text-secondary">
                Esta tela será implementada em breve
              </p>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export const NotificationsScreen: React.FC = () => {
  const navigate = useNavigate();

  const navItems = [
    { label: 'Início', path: '/home', icon: '🏠' },
    { label: 'Buscar', path: '/search', icon: '🔍' },
    { label: 'Agenda', path: '/history', icon: '📅' },
    { label: 'Perfil', path: '/profile', icon: '👤' },
  ];

  return (
    <div className="min-h-screen bg-background pb-24 flex flex-col">
      <TopBar
        title="Notificações"
        onBack={() => navigate('/home')}
      />

      <div className="flex-1 px-6 py-6">
        <div className="space-y-6">
          <div>
            <h2 className="h2 font-bold text-text-default mb-3">Minhas notificações</h2>
            <Card variant="default">
              <p className="text-text-secondary">
                Esta tela será implementada em breve
              </p>
            </Card>
          </div>
        </div>
      </div>

      <BottomNav items={navItems} />
    </div>
  );
};

export const SettingsScreen: React.FC = () => {
  const navigate = useNavigate();

  const navItems = [
    { label: 'Início', path: '/home', icon: '🏠' },
    { label: 'Buscar', path: '/search', icon: '🔍' },
    { label: 'Agenda', path: '/history', icon: '📅' },
    { label: 'Perfil', path: '/profile', icon: '👤' },
  ];

  return (
    <div className="min-h-screen bg-background pb-24 flex flex-col">
      <TopBar
        title="Configurações"
        onBack={() => navigate('/profile')}
      />

      <div className="flex-1 px-6 py-6">
        <div className="space-y-6">
          <div>
            <h2 className="h2 font-bold text-text-default mb-3">Configurações</h2>
            <Card variant="default">
              <p className="text-text-secondary">
                Esta tela será implementada em breve
              </p>
            </Card>
          </div>
        </div>
      </div>

      <BottomNav items={navItems} />
    </div>
  );
};

export const FAQScreen: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-background pb-24 flex flex-col">
      <TopBar
        title="Perguntas frequentes"
        onBack={() => navigate(-1)}
      />

      <div className="flex-1 px-6 py-6">
        <div className="space-y-6">
          <div>
            <h2 className="h2 font-bold text-text-default mb-3">FAQ</h2>
            <Card variant="default">
              <p className="text-text-secondary">
                Esta tela será implementada em breve
              </p>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export const NotFoundScreen: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center px-6">
      <div className="text-center">
        <p className="text-7xl mb-4">404</p>
        <h1 className="h1 font-bold text-primary mb-2">Página não encontrada</h1>
        <p className="text-text-secondary mb-6">Desculpe, não conseguimos encontrar esta página.</p>
        <button
          onClick={() => navigate('/home')}
          className="text-primary text-sm font-semibold hover:text-primary-dark transition-colors"
        >
          Voltar para o início
        </button>
      </div>
    </div>
  );
};
