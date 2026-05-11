import React from 'react';
import { BottomNav } from '../../components/ui/BottomNav';
import { TopBar } from '../../components/ui/TopBar';
import { useNavigate } from 'react-router-dom';
import { mainNavItems } from '../../data/navigation';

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

  return (
    <div className="min-h-screen bg-background pb-24 flex flex-col">
      <TopBar
        title={title}
        onBack={() => navigate(-1)}
        rightAction={rightAction}
      />

      <div className="mx-auto flex-1 w-full max-w-[420px] px-6 py-6">
        {children}
      </div>

      <BottomNav items={mainNavItems} />
    </div>
  );
};
