import React from 'react';
import { MainLayout } from './MainLayout';
import { Card } from '../../components/ui/Card';

export const SearchScreen: React.FC = () => {
  return (
    <MainLayout title="Buscar hemocentro">
      <div className="space-y-6">
        <div>
          <h2 className="h2 font-bold text-text-default mb-3">Buscar hemocentro</h2>
          <Card variant="default">
            <p className="text-text-secondary">
              Esta tela será implementada em breve
            </p>
          </Card>
        </div>
      </div>
    </MainLayout>
  );
};
