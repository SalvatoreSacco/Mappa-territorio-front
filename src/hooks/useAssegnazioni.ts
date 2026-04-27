'use client';

import useSWR from 'swr';
import { getAssegnazioni } from '@/lib/api';
import { Assegnazione } from '@/types';

export function useAssegnazioni() {
  const { data, error, isLoading, mutate } = useSWR<Assegnazione[]>(
    '/assegnazioni',
    () => getAssegnazioni(),
    {
      revalidateOnFocus: false,
      revalidateOnReconnect: false,
      dedupingInterval: 60000, // Cache for 1 minute
    }
  );

  return {
    assegnazioni: data || [],
    isLoading,
    isError: !!error,
    error,
    mutate, // To manually refresh data after creating/deleting
  };
}
