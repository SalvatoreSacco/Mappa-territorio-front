'use client';

import { MapContainer, TileLayer, GeoJSON, useMap } from 'react-leaflet';
import { useMemo, useState, useRef } from 'react';
import L from 'leaflet';
import pointOnFeature from '@turf/point-on-feature';
import { Comune, Assegnazione } from '@/types';
import { comuniToGeoJSON } from '@/lib/geojson';
import { TRAPANI_CENTER, TRAPANI_ZOOM, COLORS, TILE_LAYER, DISTRETTI } from '@/lib/constants';
import 'leaflet/dist/leaflet.css';

function DisableDoubleClickZoom() {
  const map = useMap();
  useMemo(() => { map.doubleClickZoom.disable(); }, [map]);
  return null;
}

interface MapClientProps {
  comuni: Comune[];
  assegnazioni: Assegnazione[];
  onComuneClick: (comune: Comune) => void;
  selectedComuneId?: number | null;
}

// Leggenda fissa sovrapposta alla mappa
function DistrictLegend() {
  return (
    <div className="absolute bottom-8 left-3 z-[1000] bg-white/90 backdrop-blur-sm rounded-xl shadow-lg p-3 text-xs">
      <p className="font-semibold text-gray-700 mb-2 uppercase tracking-wide text-[10px]">Distretti</p>
      <div className="space-y-1.5">
        {Object.entries(DISTRETTI).map(([id, { nome, color }]) => (
          <div key={id} className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-sm flex-shrink-0" style={{ backgroundColor: color }} />
            <span className="text-gray-700">{nome}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function MapClient({
  comuni,
  assegnazioni,
  onComuneClick,
  selectedComuneId,
}: MapClientProps) {
  const [hoveredComuneId, setHoveredComuneId] = useState<number | null>(null);
  const lastClickTimeRef = useRef<number>(0);

  const geojsonData = useMemo(() => comuniToGeoJSON(comuni), [comuni]);

  // Mappa nome comune (lowercase) → colore distretto
  const districtColorMap = useMemo(() => {
    const map = new Map<string, string>();
    for (const { color, comuni: nomi } of Object.values(DISTRETTI)) {
      for (const nome of nomi) {
        map.set(nome, color);
      }
    }
    return map;
  }, []);

  const getDistrictColor = (nomeComune: string): string =>
    districtColorMap.get(nomeComune.toLowerCase()) ?? COLORS.UNASSIGNED;

  return (
    <div className="relative" style={{ height: 'calc(100vh - 3rem)' }}>
      <MapContainer
        center={TRAPANI_CENTER}
        zoom={TRAPANI_ZOOM}
        style={{ height: '100%', width: '100%' }}
      >
        <DisableDoubleClickZoom />
        <TileLayer url={TILE_LAYER.url} attribution={TILE_LAYER.attribution} />

        <GeoJSON
          data={geojsonData}
          style={(feature) => {
            const comuneId = feature?.properties?.id;
            const nomeComune = feature?.properties?.nome ?? '';
            const isSelected = selectedComuneId === comuneId;
            const isHovered = hoveredComuneId === comuneId;

            let fillColor = getDistrictColor(nomeComune);
            if (isSelected) fillColor = COLORS.SELECTED;
            else if (isHovered) fillColor = COLORS.HOVER;

            return {
              fillColor,
              weight: isSelected ? 3 : 1.5,
              opacity: 1,
              color: COLORS.WHITE,
              fillOpacity: isSelected || isHovered ? 0.9 : 0.75,
            };
          }}
          onEachFeature={(feature, layer) => {
            const comune = comuni.find((c) => c.id === feature.properties.id);
            if (!comune) return;

            layer.bindTooltip(feature.properties.nome, {
              permanent: false,
              direction: 'top',
              offset: L.point(0, -4),
              className: 'comune-tooltip',
            });

            layer.on('click', (e: L.LeafletMouseEvent) => {
              L.DomEvent.stopPropagation(e);
              const now = Date.now();
              if (now - lastClickTimeRef.current < 250) return;
              lastClickTimeRef.current = now;
              layer.closeTooltip();
              onComuneClick(comune);
            });

            layer.on('mouseover', () => {
              setHoveredComuneId(feature.properties.id);
              const pt = pointOnFeature(feature);
              const [lng, lat] = pt.geometry.coordinates;
              layer.openTooltip(L.latLng(lat, lng));
            });

            layer.on('mouseout', () => {
              setHoveredComuneId(null);
              layer.closeTooltip();
            });
          }}
        />
      </MapContainer>

      <DistrictLegend />
    </div>
  );
}
