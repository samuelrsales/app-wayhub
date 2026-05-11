import React, { useState, useMemo, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { MainLayout } from './MainLayout';
import { Building2, CalendarDays, Flame, MapPin, X } from 'lucide-react';
import { Input } from '../../components/ui/Input';
import { FilterChips } from '../../components/ui/FilterChips';
import { HemocenterCard } from '../../components/domain/HemocenterCard';
import { EmptyState } from '../../components/domain/EmptyState';
import { mockHemocenters } from '../../data/mockHemocenters';
import type { Hemocenter } from '../../types/domain';

// Chips de filtro disponíveis
const FILTER_CHIPS = [
  {
    id: 'urgent',
    label: (
      <span className="inline-flex items-center gap-1.5">
        <Flame className="h-3.5 w-3.5" aria-hidden="true" />
        Urgente
      </span>
    ),
  },
  {
    id: 'has-slots',
    label: (
      <span className="inline-flex items-center gap-1.5">
        <CalendarDays className="h-3.5 w-3.5" aria-hidden="true" />
        Com horários
      </span>
    ),
  },
  {
    id: 'nearby',
    label: (
      <span className="inline-flex items-center gap-1.5">
        <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
        Próximo (&lt; 10km)
      </span>
    ),
  },
  { id: 'city-contagem', label: 'Contagem' },
  { id: 'city-bh', label: 'Belo Horizonte' },
  { id: 'city-udi', label: 'Uberlândia' },
];

const hasAnyCriticalStock = (hemocenter: Hemocenter): boolean =>
  Object.values(hemocenter.stock).some((s) => s === 'critical');

const hasAvailableSlots = (hemocenter: Hemocenter): boolean =>
  hemocenter.availableSlots.some((s) => s.available);

export const SearchScreen: React.FC = () => {
  const navigate = useNavigate();
  const [searchText, setSearchText] = useState('');
  const [activeFilters, setActiveFilters] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const loadingTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const hasActiveFilters = activeFilters.length > 0 || searchText.trim().length > 0;

  useEffect(() => {
    return () => {
      if (loadingTimerRef.current) clearTimeout(loadingTimerRef.current);
    };
  }, []);

  const handleToggleFilter = (id: string) => {
    setActiveFilters((prev) =>
      prev.includes(id) ? prev.filter((f) => f !== id) : [...prev, id]
    );
  };

  const handleClearAll = () => {
    setSearchText('');
    setActiveFilters([]);
  };

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setSearchText(value);

    if (loadingTimerRef.current) clearTimeout(loadingTimerRef.current);

    if (value.length > 0) {
      setIsLoading(true);
      loadingTimerRef.current = setTimeout(() => setIsLoading(false), 300);
    } else {
      setIsLoading(false);
    }
  };

  const filteredHemocenters = useMemo(() => {
    let results = [...mockHemocenters];

    // Filtro de texto
    const query = searchText.trim().toLowerCase();
    if (query) {
      results = results.filter(
        (h) =>
          h.name.toLowerCase().includes(query) ||
          h.city.toLowerCase().includes(query) ||
          h.address.toLowerCase().includes(query)
      );
    }

    // Filtro: urgente
    if (activeFilters.includes('urgent')) {
      results = results.filter(hasAnyCriticalStock);
    }

    // Filtro: com horários
    if (activeFilters.includes('has-slots')) {
      results = results.filter(hasAvailableSlots);
    }

    // Filtro: próximo (< 10 km)
    if (activeFilters.includes('nearby')) {
      results = results.filter((h) => h.distanceKm < 10);
    }

    // Filtros de cidade
    const cityFilters: Record<string, string> = {
      'city-contagem': 'Contagem',
      'city-bh': 'Belo Horizonte',
      'city-udi': 'Uberlândia',
    };
    const selectedCities = activeFilters
      .filter((f) => f in cityFilters)
      .map((f) => cityFilters[f]);

    if (selectedCities.length > 0) {
      results = results.filter((h) => selectedCities.includes(h.city));
    }

    return results;
  }, [searchText, activeFilters]);

  return (
    <MainLayout title="Buscar hemocentro">
      <div className="space-y-4">
        {/* Campo de busca */}
        <Input
          placeholder="Buscar por nome, cidade ou endereço..."
          value={searchText}
          onChange={handleSearchChange}
          state={searchText ? 'filled' : 'default'}
          aria-label="Buscar hemocentro"
        />

        {/* Chips de filtro */}
        <div>
          <FilterChips
            chips={FILTER_CHIPS}
            selected={activeFilters}
            onToggle={handleToggleFilter}
          />
        </div>

        {/* Barra de resultados + limpar */}
        <div className="flex items-center justify-between">
          <p className="text-sm text-text-muted">
            {isLoading ? 'Buscando...' : `${filteredHemocenters.length} hemocentro(s)`}
          </p>
          {hasActiveFilters && (
            <button
              onClick={handleClearAll}
              className="text-sm text-primary font-semibold active:opacity-70 transition-opacity"
              aria-label="Limpar todos os filtros"
            >
              <span className="inline-flex items-center gap-1">
                Limpar filtros
                <X className="h-4 w-4" strokeWidth={2.4} aria-hidden="true" />
              </span>
            </button>
          )}
        </div>

        {/* Lista de hemocentros */}
        {isLoading ? (
          <div className="space-y-3">
            {[1, 2, 3].map((i) => (
              <div
                key={i}
                className="bg-surface rounded-card p-4 shadow-soft animate-pulse"
                aria-hidden="true"
              >
                <div className="h-4 bg-background rounded w-3/4 mb-2" />
                <div className="h-3 bg-background rounded w-1/2 mb-3" />
                <div className="h-3 bg-background rounded w-full" />
              </div>
            ))}
          </div>
        ) : filteredHemocenters.length > 0 ? (
          <div className="space-y-3">
            {filteredHemocenters.map((hemocenter) => (
              <HemocenterCard
                key={hemocenter.id}
                hemocenter={hemocenter}
                onClick={() => navigate(`/hemocenter/${hemocenter.id}`)}
                showStock
              />
            ))}
          </div>
        ) : (
          <EmptyState
            icon={<Building2 className="h-12 w-12" strokeWidth={2} aria-hidden="true" />}
            title="Nenhum hemocentro encontrado"
            description={
              hasActiveFilters
                ? 'Nenhum resultado corresponde aos filtros selecionados. Tente ajustar os filtros.'
                : 'Nenhum hemocentro disponível no momento.'
            }
            actionLabel={hasActiveFilters ? 'Limpar filtros' : undefined}
            onAction={hasActiveFilters ? handleClearAll : undefined}
          />
        )}

        {/* Aviso de distância mockada */}
        <p className="text-xs text-text-muted text-center pb-2">
          Distâncias simuladas. Ative a localização no perfil para dados reais.
        </p>
      </div>
    </MainLayout>
  );
};
