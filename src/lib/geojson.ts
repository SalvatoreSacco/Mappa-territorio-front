import { Comune, GeoJSONFeatureCollection } from '@/types';

/**
 * Convert array of Comuni to GeoJSON FeatureCollection
 * This is required for Leaflet to render the geometries correctly
 */
export function comuniToGeoJSON(comuni: Comune[]): GeoJSONFeatureCollection {
  return {
    type: 'FeatureCollection',
    features: comuni.map((comune) => ({
      type: 'Feature' as const,
      properties: {
        id: comune.id,
        nome: comune.nome,
      },
      geometry: comune.geometry,
    })),
  };
}

/**
 * Get color for a comune based on assignment status
 */
export function getColorByAssignment(
  comuneId: number,
  assignedIds: Set<number>
): string {
  return assignedIds.has(comuneId) ? '#22c55e' : '#808080';
}

/**
 * Style object for GeoJSON layers
 */
export const defaultGeoJSONStyle = {
  weight: 2,
  opacity: 1,
  color: 'white',
  dashArray: '3',
  fillOpacity: 0.7,
};

/**
 * Hover style for GeoJSON layers
 */
export const hoverGeoJSONStyle = {
  weight: 3,
  opacity: 1,
  color: 'white',
  dashArray: '3',
  fillOpacity: 0.9,
};
