import React from 'react';
import { ProgressBar } from '../ui/ProgressBar';
import { Card } from '../ui/Card';
import type { ScreeningQuestion as ScreeningQuestionType } from '../../types/domain';

export interface ScreeningQuestionProps {
  question: ScreeningQuestionType;
  currentQuestion: number;
  totalQuestions: number;
  onYes: () => void;
  onNo: () => void;
  isLoading?: boolean;
}

export const ScreeningQuestion: React.FC<ScreeningQuestionProps> = ({
  question,
  currentQuestion,
  totalQuestions,
  onYes,
  onNo,
  isLoading = false,
}) => {
  return (
    <div className="flex flex-col gap-6">
      <ProgressBar current={currentQuestion} total={totalQuestions} />

      <div>
        <p className="text-xs text-text-muted mb-4">
          Pergunta {currentQuestion} de {totalQuestions}
        </p>
        <h2 className="h2 font-bold text-text-default mb-6">{question.text}</h2>
      </div>

      <Card variant="default" className="bg-primary-soft border-l-4 border-primary">
        <p className="text-sm text-text-default font-semibold">ℹ Contexto</p>
        <p className="text-xs text-text-secondary mt-2">{question.reason}</p>
      </Card>

      <div className="flex gap-3">
        <button
          onClick={onNo}
          disabled={isLoading}
          className="flex-1 h-14 bg-background text-primary border-2 border-primary rounded-button font-bold transition-all disabled:opacity-50"
        >
          Não
        </button>
        <button
          onClick={onYes}
          disabled={isLoading}
          className="flex-1 h-14 bg-primary text-white rounded-button font-bold transition-all disabled:opacity-50"
        >
          Sim
        </button>
      </div>
    </div>
  );
};
