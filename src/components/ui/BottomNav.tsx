import React from 'react';
import { Link, useLocation } from 'react-router-dom';

export interface BottomNavItem {
  label: string;
  path: string;
  icon: React.ReactNode;
}

export interface BottomNavProps {
  items: BottomNavItem[];
}

export const BottomNav: React.FC<BottomNavProps> = ({ items }) => {
  const location = useLocation();

  return (
    <nav className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[420px] bg-surface border-t border-border safe-area-bottom">
      <div className="mx-auto flex h-20 w-full max-w-[420px] items-center justify-around px-1">
        {items.map((item) => {
          const isActive = location.pathname === item.path || location.pathname.startsWith(item.path + '/');
          return (
            <Link
              key={item.path}
              to={item.path}
              className="flex h-full flex-1 flex-col items-center justify-center gap-1 rounded-2xl text-[11px] font-semibold transition-colors focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-primary/15"
              aria-current={isActive ? 'page' : undefined}
            >
              <div
                className={`flex items-center justify-center h-7 w-7 ${
                  isActive ? 'text-primary' : 'text-text-secondary'
                }`}
              >
                {item.icon}
              </div>
              <span
                className={`${
                  isActive ? 'text-primary' : 'text-text-secondary'
                }`}
              >
                {item.label}
              </span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
};
