// Map configuration
export const TRAPANI_CENTER: [number, number] = [37.9161, 12.5276]; // lat, lng
export const TRAPANI_ZOOM = 10;

// Colors
export const COLORS = {
  UNASSIGNED: '#808080', // Gray
  ASSIGNED: '#22c55e', // Green
  HOVER: '#3b82f6', // Blue
  SELECTED: '#f97316', // Orange
  WHITE: 'white',
};

// API configuration
export const API_CONFIG = {
  BASE_URL: process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000',
  TIMEOUT: 30000,
};

// Distretti sanitari con colori bordo e comuni associati (matching case-insensitive)
export const DISTRETTI: Record<number, { nome: string; color: string; comuni: string[] }> = {
  50: {
    nome: 'Distretto 50 – Trapani',
    color: '#ef4444',
    comuni: ['trapani', 'erice', 'valderice', 'custonaci', 'san vito lo capo', 'paceco', 'misiliscemi', 'favignana', 'buseto palizzolo'],
  },
  51: {
    nome: 'Distretto 51 – Marsala',
    color: '#16a34a',
    comuni: ['marsala', 'petrosino'],
  },
  52: {
    nome: 'Distretto 52 – Mazara del Vallo',
    color: '#a855f7',
    comuni: ['mazara del vallo', 'campobello di mazara', 'salemi', 'vita'],
  },
  53: {
    nome: 'Distretto 53 – Pantelleria',
    color: '#f59e0b',
    comuni: ['pantelleria'],
  },
  54: {
    nome: 'Distretto 54 – Castelvetrano',
    color: '#06b6d4',
    comuni: ['castelvetrano', 'partanna', 'santa ninfa', 'gibellina', 'salaparuta', 'poggioreale'],
  },
  55: {
    nome: 'Distretto 55 – Alcamo',
    color: '#ec4899',
    comuni: ['alcamo', 'castellammare del golfo', 'calatafimi-segesta', 'calatafimi', 'segesta'],
  },
};

// Map tile layer
export const TILE_LAYER = {
  url: 'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',
  attribution:
    '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
};
