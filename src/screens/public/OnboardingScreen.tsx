import React, { useState } from 'react';
import { BarChart3, CalendarCheck2, Droplets } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { Button } from '../../components/ui/Button';
import { useAppState } from '../../hooks/useAppState';

interface OnboardingSlide {
  title: string;
  description: string;
  icon: React.ReactNode;
}

const slides: OnboardingSlide[] = [
  {
    title: 'Doe sangue, salve vidas',
    description: 'Sua doação salva vidas! Vamos começar?',
    icon: <Droplets className="h-11 w-11" strokeWidth={2.15} aria-hidden="true" />,
  },
  {
    title: 'Veja onde seu tipo é necessário',
    description: 'Acompanhe em tempo real a necessidade de seu tipo sanguíneo nos hemocentros próximos.',
    icon: <BarChart3 className="h-11 w-11" strokeWidth={2.15} aria-hidden="true" />,
  },
  {
    title: 'Agende em poucos passos',
    description: 'Encontre um hemocentro, realize uma pré-triagem rápida e agende sua doação.',
    icon: <CalendarCheck2 className="h-11 w-11" strokeWidth={2.15} aria-hidden="true" />,
  },
];

export const OnboardingScreen: React.FC = () => {
  const navigate = useNavigate();
  const { completeOnboarding } = useAppState();
  const [currentSlide, setCurrentSlide] = useState(0);

  const handleNext = () => {
    if (currentSlide < slides.length - 1) {
      setCurrentSlide(currentSlide + 1);
    } else {
      completeOnboarding();
      navigate('/home', { replace: true });
    }
  };

  const handleSkip = () => {
    completeOnboarding();
    navigate('/home', { replace: true });
  };

  const slide = slides[currentSlide];

  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center px-6 py-10">
      {/* Skip button */}
      <button
        onClick={handleSkip}
        className="absolute top-6 right-6 text-text-muted hover:text-text-default transition-colors text-sm font-semibold"
      >
        Pular
      </button>

      {/* Content */}
      <div className="mb-10 flex max-w-[420px] flex-1 flex-col items-center justify-center gap-6 text-center">
        <div className="h-24 w-24 rounded-[28px] bg-primary-soft text-primary flex items-center justify-center shadow-soft">
          {slide.icon}
        </div>
        <div>
          <h1 className="display text-[28px] font-bold text-primary mb-3">{slide.title}</h1>
          <p className="text-text-secondary text-base leading-7 max-w-sm">{slide.description}</p>
        </div>
      </div>

      {/* Indicators */}
      <div className="flex gap-2 mb-8">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`h-2 rounded-full transition-all ${
              index === currentSlide
                ? 'bg-primary w-8'
                : 'bg-border w-2'
            }`}
            aria-label={`Ir para slide ${index + 1}`}
          />
        ))}
      </div>

      {/* Navigation */}
      <div className="w-full max-w-[420px] space-y-3">
        <Button
          variant="primary"
          size="md"
          onClick={handleNext}
          fullWidth
        >
          {currentSlide === slides.length - 1 ? 'Começar' : 'Próximo'}
        </Button>
        <Button
          variant="ghost"
          size="md"
          onClick={() => currentSlide > 0 && setCurrentSlide(currentSlide - 1)}
          fullWidth
          disabled={currentSlide === 0}
        >
          Anterior
        </Button>
      </div>
    </div>
  );
};
