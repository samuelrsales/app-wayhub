import React from 'react';
import { BottomNav } from '../../components/ui/BottomNav';
import { TopBar } from '../../components/ui/TopBar';
import { useNavigate } from 'react-router-dom';

export interface MainLayoutProps {
  title: string;
  children: React.ReactNode;
  rightAction?: {
    icon?: React.ReactNode;
    label?: string;
    onClick: () => void;
  };
}

export const MainLayout: React.FC<MainLayoutProps> = ({
  title,
  children,
  rightAction,
}) => {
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
        title={title}
        onBack={() => navigate(-1)}
        rightAction={rightAction}
      />

      <div className="flex-1 px-6 py-6">
        {children}
      </div>

      <BottomNav items={navItems} />
    </div>
  );
};
