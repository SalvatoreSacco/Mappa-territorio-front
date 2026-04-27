'use client';

import { useOperatoriList } from '@/hooks/useOperatoriList';
import { useCategorie } from '@/hooks/useCategorie';
import OperatoriTable from '@/components/operatori/OperatoriTable';
import CategorieSection from '@/components/operatori/CategorieSection';

export default function OperatoriPage() {
  const { operatori, isLoading, mutate: mutateOperatori } = useOperatoriList();
  const { categorie, mutate: mutateCategorie } = useCategorie();

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-6xl mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-gray-900">Operatori</h1>
          <p className="text-gray-500 text-sm mt-1">
            Gestisci gli operatori e le loro assegnazioni ai comuni
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
          <div className="lg:col-span-2">
            <OperatoriTable
              operatori={operatori}
              categorie={categorie}
              isLoading={isLoading}
              onMutate={mutateOperatori}
            />
          </div>

          <div className="lg:col-span-1">
            <CategorieSection
              categorie={categorie}
              onMutate={mutateCategorie}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
