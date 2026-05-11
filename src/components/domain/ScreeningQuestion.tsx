import React from 'react';
import { CircleHelp, ChevronLeft } from 'lucide-react';
import { ProgressBar } from '../ui/ProgressBar';
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';
import type { ScreeningQuestion as ScreeningQuestionType } from '../../types/domain';

export interface ScreeningQuestionProps {
  question: ScreeningQuestionType;
  currentQuestion: number;
  totalQuestions: number;
  onYes: () => void;
  onNo: () => void;
  onBack?: () => void;
  canGoBack?: boolean;
  isLoading?: boolean;
}

export const ScreeningQuestion: React.FC<ScreeningQuestionProps> = ({
  question,
  currentQuestion,
  totalQuestions,
  onYes,
  onNo,
  onBack,
  canGoBack = false,
  isLoading = false,
}) => {
  const progressLabel = `${currentQuestion} de ${totalQuestions}`;
  const progressValue = Math.round((currentQuestion / totalQuestions) * 100);

  return (
    <div className="space-y-6">
      <div className="space-y-3">
        <div className="flex items-center justify-between text-sm">
          <span className="font-semibold text-text-default">Pré-triagem</span>
          <span className="text-text-muted">{progressLabel}</span>
        </div>
        <ProgressBar current={currentQuestion} total={totalQuestions} />
        <p className="text-xs text-text-muted">{progressValue}% concluído</p>
      </div>

      <Card variant="highlight" className="space-y-5">
        <div className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-primary-soft text-primary">
          <CircleHelp className="h-5 w-5" aria-hidden="true" />
        </div>

        <div className="space-y-3">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-text-muted">
            Pergunta {currentQuestion}
          </p>
          <h2 className="h2 font-bold text-text-default leading-tight">{question.text}</h2>
          <p className="text-sm text-text-secondary">{question.helperText}</p>
        </div>
      </Card>

      <div className="grid grid-cols-2 gap-3">
        <Button variant="outline" size="md" onClick={onNo} isLoading={isLoading}>
          Não
        </Button>
        <Button variant="primary" size="md" onClick={onYes} isLoading={isLoading}>
          Sim
        </Button>
      </div>

      {canGoBack && onBack && (
        <Button
          variant="ghost"
          size="sm"
          onClick={onBack}
          fullWidth={false}
          className="mx-auto px-3"
        >
          <span className="inline-flex items-center gap-2">
            <ChevronLeft className="h-4 w-4" aria-hidden="true" />
            Voltar
          </span>
        </Button>
      )}
    </div>
  );
};
