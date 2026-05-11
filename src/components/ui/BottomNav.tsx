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
    <nav className="fixed bottom-0 left-0 right-0 bg-surface border-t border-border safe-area-bottom">
      <div className="flex items-center justify-around h-20 px-1">
        {items.map((item) => {
          const isActive = location.pathname === item.path || location.pathname.startsWith(item.path + '/');
          return (
            <Link
              key={item.path}
              to={item.path}
              className="flex-1 flex flex-col items-center justify-center h-full gap-1 text-[11px] font-semibold transition-colors"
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
