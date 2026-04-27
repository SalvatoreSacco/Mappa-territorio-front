import dynamic from 'next/dynamic';
import { Comune, Assegnazione } from '@/types';

const MapClient = dynamic(() => import('./MapClient'), {
  ssr: false,
  loading: () => (
    <div className="flex items-center justify-center h-[calc(100vh-3rem)] w-full bg-gray-100">
      <div className="text-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
        <p className="text-gray-600">Caricamento mappa...</p>
      </div>
    </div>
  ),
});

interface MapProps {
  comuni: Comune[];
  assegnazioni: Assegnazione[];
  onComuneClick: (comune: Comune) => void;
  selectedComuneId?: number | null;
}

export default function Map({
  comuni,
  assegnazioni,
  onComuneClick,
  selectedComuneId,
}: MapProps) {
  return (
    <MapClient
      comuni={comuni}
      assegnazioni={assegnazioni}
      onComuneClick={onComuneClick}
      selectedComuneId={selectedComuneId}
    />
  );
}
