'use client';

import { useState } from 'react';
import Map from '@/components/Map';
import Sidebar from '@/components/Sidebar';
import { useComuniData } from '@/hooks/useComuniData';
import { useAssegnazioni } from '@/hooks/useAssegnazioni';
import { Comune } from '@/types';

export default function Home() {
  const { comuni, isLoading: isComuniLoading, isError: isComuniError } =
    useComuniData();
  const { assegnazioni } = useAssegnazioni();
  const [selectedComune, setSelectedComune] = useState<Comune | null>(null);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  if (isComuniLoading) {
    return (
      <div className="flex items-center justify-center h-[calc(100vh-3rem)] w-full bg-gray-100">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Caricamento comuni...</p>
        </div>
      </div>
    );
  }

  if (isComuniError) {
    return (
      <div className="flex items-center justify-center h-[calc(100vh-3rem)] w-full bg-red-50">
        <div className="text-center">
          <p className="text-red-600 font-semibold">Errore nel caricamento</p>
          <p className="text-red-500 text-sm mt-2">
            Verifica che il backend sia in esecuzione a http://localhost:3000
          </p>
        </div>
      </div>
    );
  }

  const handleComuneClick = (comune: Comune) => {
    setSelectedComune(comune);
    setSidebarOpen(true);
  };

  const handleCloseSidebar = () => {
    setSidebarOpen(false);
    // Delay clearing selection to allow animation to finish
    setTimeout(() => setSelectedComune(null), 300);
  };

  return (
    <div className="w-full h-[calc(100vh-3rem)]">
      <Map
        comuni={comuni}
        assegnazioni={assegnazioni}
        onComuneClick={handleComuneClick}
        selectedComuneId={selectedComune?.id}
      />

      <Sidebar
        isOpen={sidebarOpen}
        comune={selectedComune}
        onClose={handleCloseSidebar}
      />
    </div>
  );
}
