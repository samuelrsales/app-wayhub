import React from 'react';

export interface AppLogoProps {
  className?: string;
}

export const AppLogo: React.FC<AppLogoProps> = ({ className = '' }) => {
  return (
    <img
      src="/logo-completa-doe-mais.svg"
      alt="Doe+"
      className={`block h-auto select-none ${className}`}
      draggable={false}
    />
  );
};