'use client';

import useSWR from 'swr';
import { getOperatori } from '@/lib/api';
import { Operatore } from '@/types';

export function useOperatoriList() {
  const { data, error, isLoading, mutate } = useSWR<Operatore[]>(
    '/operatori',
    getOperatori,
    { revalidateOnFocus: false }
  );

  return {
    operatori: data || [],
    isLoading,
    isError: !!error,
    mutate,
  };
}
