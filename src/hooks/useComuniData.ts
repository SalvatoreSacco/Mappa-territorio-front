'use client';

import useSWR from 'swr';
import { getComuniList } from '@/lib/api';
import { Comune } from '@/types';

export function useComuniData() {
  const { data, error, isLoading } = useSWR<Comune[]>(
    'comuni',
     getComuniList,
    {
      revalidateOnFocus: false,
      revalidateOnReconnect: false,
      dedupingInterval: 60000, // Cache for 1 minute
    }
  );

  return {
    comuni: (data ?? []).slice().sort((a, b) => a.nome.localeCompare(b.nome, 'it')),
    isLoading,
    isError: !!error,
    error,
  };
}
