'use client';

import { useState, useEffect } from 'react';
import { OperatoriByCategoria } from '@/types';
import { API_CONFIG } from '@/lib/constants';

interface UseOperatoriResult {
  operatori: OperatoriByCategoria[];
  isLoading: boolean;
  isError: boolean;
  error: string | null;
}

export function useOperatori(comuneId: number | null): UseOperatoriResult {
  const [operatori, setOperatori] = useState<OperatoriByCategoria[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isError, setIsError] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!comuneId) {
      setOperatori([]);
      setIsError(false);
      setError(null);
      return;
    }

    const fetchOperatori = async () => {
      try {
        setIsLoading(true);
        setIsError(false);
        setError(null);

        const response = await fetch(
          `${API_CONFIG.BASE_URL}/comuni/${comuneId}/operatori`
        );

        if (!response.ok) {
          throw new Error(`Errore ${response.status}: ${response.statusText}`);
        }

        const data = await response.json();
        setOperatori(Array.isArray(data) ? data : []);
      } catch (err) {
        const message = err instanceof Error ? err.message : 'Errore nel caricamento';
        setError(message);
        setIsError(true);
        setOperatori([]);
      } finally {
        setIsLoading(false);
      }
    };

    fetchOperatori();
  }, [comuneId]);

  return { operatori, isLoading, isError, error };
}
