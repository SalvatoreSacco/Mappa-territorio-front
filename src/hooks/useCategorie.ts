'use client';

import useSWR from 'swr';
import { getCategorie } from '@/lib/api';
import { Categoria } from '@/types';

export function useCategorie() {
  const { data, error, isLoading, mutate } = useSWR<Categoria[]>(
    '/categorie',
    getCategorie,
    { revalidateOnFocus: false }
  );

  return {
    categorie: data || [],
    isLoading,
    isError: !!error,
    mutate,
  };
}
