export interface Geometry {
  type: 'MultiPolygon' | 'Polygon';
  coordinates: number[][][] | number[][][][];
}

export interface Comune {
  id: number;
  nome: string;
  geometry: Geometry;
}

export interface User {
  id: number;
  nome: string;
  email: string;
  phone: string;
}

export interface Assegnazione {
  id: number;
  user_id: number;
  comune_id: number;
  user: User;
  comune: Comune;
}

export interface GeoJSONFeature {
  type: 'Feature';
  properties: {
    id: number;
    nome: string;
  };
  geometry: Geometry;
}

export interface GeoJSONFeatureCollection {
  type: 'FeatureCollection';
  features: GeoJSONFeature[];
}

export interface FindComuneResult {
  id: number;
  nome: string;
  geometry: Geometry;
}

export interface ImportResponse {
  success: boolean;
  message: string;
  data: {
    imported: number;
    skipped: number;
    errors: number;
  };
}

export interface Categoria {
  id: number;
  nome: string;
}

export interface ComuneRef {
  id: number;
  nome: string;
}

export interface Operatore {
  id: number;
  nome: string;
  cognome: string;
  categoria: Categoria;
  comuni: ComuneRef[];
}

// Formato restituito da GET /comuni/:id/operatori (già raggruppato per categoria)
export interface OperatoreRef {
  id: number;
  nome: string;
  cognome: string;
}

export interface OperatoriByCategoria {
  categoria: string;
  operatori: OperatoreRef[];
}
