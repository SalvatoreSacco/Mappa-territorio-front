'use client';

import { OperatoriByCategoria } from '@/types';
import { Users, AlertCircle } from 'lucide-react';

interface OperatorListProps {
  operatori: OperatoriByCategoria[];
  isLoading: boolean;
  isError: boolean;
  error: string | null;
}

export default function OperatorList({
  operatori,
  isLoading,
  isError,
  error,
}: OperatorListProps) {
  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-8">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="flex items-start gap-3 p-4 bg-red-50 rounded-lg">
        <AlertCircle className="w-5 h-5 text-red-600 mt-0.5 flex-shrink-0" />
        <div>
          <p className="text-red-800 font-medium">Errore nel caricamento</p>
          <p className="text-red-700 text-sm">{error}</p>
        </div>
      </div>
    );
  }

  const totalOperatori = operatori.reduce((sum, g) => sum + g.operatori.length, 0);

  if (totalOperatori === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-8 text-gray-500">
        <Users className="w-8 h-8 mb-2 opacity-50" />
        <p>Nessun operatore assegnato</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {operatori.map((gruppo) => (
        <div key={gruppo.categoria}>
          <h4 className="font-semibold text-gray-900 text-sm uppercase tracking-wide mb-2 px-4 py-2 bg-gray-100 rounded">
            {gruppo.categoria}
          </h4>
          <div className="space-y-2 px-4">
            {gruppo.operatori.map((op) => (
              <div
                key={op.id}
                className="p-3 bg-white border border-gray-200 rounded-lg hover:border-blue-400 hover:shadow-sm transition-all"
              >
                <p className="font-medium text-gray-900 text-sm">
                  {op.nome} {op.cognome}
                </p>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
