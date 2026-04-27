'use client';

import { Comune } from '@/types';
import { useOperatori } from '@/hooks/useOperatori';
import OperatorList from './OperatorList';
import { X, MapPin } from 'lucide-react';

interface SidebarProps {
  isOpen: boolean;
  comune: Comune | null;
  onClose: () => void;
}

export default function Sidebar({ isOpen, comune, onClose }: SidebarProps) {
  const { operatori, isLoading, isError, error } = useOperatori(
    comune?.id ?? null
  );

  return (
    <>
      {/* Overlay - clickable to close */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/20 z-[9998] transition-opacity"
          onClick={onClose}
          style={{ display: isOpen ? 'block' : 'none' }}
        />
      )}

      {/* Sidebar */}
      <div
        className="fixed left-0 top-0 h-screen w-96 bg-white shadow-2xl overflow-hidden transition-transform duration-300 ease-out z-[9999]"
        style={{
          transform: isOpen ? 'translateX(0)' : 'translateX(-100%)',
          pointerEvents: isOpen ? 'auto' : 'none',
        }}
      >
        {comune && (
          <div className="h-full flex flex-col">
            {/* Header */}
            <div className="flex items-start justify-between p-6 border-b border-gray-200 bg-gradient-to-r from-blue-50 to-blue-100 flex-shrink-0">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-2">
                  <MapPin className="w-5 h-5 text-blue-600" />
                  <h2 className="text-xl font-bold text-gray-900">
                    {comune.nome}
                  </h2>
                </div>
                <p className="text-sm text-gray-600">ID: {comune.id}</p>
              </div>
              <button
                onClick={onClose}
                className="text-gray-400 hover:text-gray-600 transition-colors ml-4 flex-shrink-0"
                aria-label="Chiudi sidebar"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            {/* Content */}
            <div className="flex-1 p-6 overflow-y-auto">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">
                Operatori
              </h3>
              <OperatorList
                operatori={operatori}
                isLoading={isLoading}
                isError={isError}
                error={error}
              />
            </div>

            {/* Footer */}
            <div className="border-t border-gray-200 p-4 flex-shrink-0 bg-gray-50">
              <button
                onClick={onClose}
                className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-4 rounded-lg transition-colors"
              >
                Chiudi
              </button>
            </div>
          </div>
        )}
      </div>
    </>
  );
}
