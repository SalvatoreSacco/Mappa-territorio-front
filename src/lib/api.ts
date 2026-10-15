import {
  Comune,
  User,
  Assegnazione,
  FindComuneResult,
  ImportResponse,
  Operatore,
  Categoria,
} from '@/types';
import { getAuthHeaders } from './auth';

const API_BASE = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000';

async function throwIfNotOk(res: Response, label: string): Promise<void> {
  if (res.ok) return;
  let detail = '';
  try {
    const text = await res.text();
    detail = text ? ` — ${text}` : '';
  } catch {
    // ignore
  }
  throw new Error(`[${res.status}] ${label}${detail}`);
}

// Comuni endpoints
export async function getComuniList(): Promise<Comune[]> {
  const res = await fetch(`${API_BASE}/comuni`);
  if (!res.ok) throw new Error('Failed to fetch comuni');
  return res.json();
}

export async function getComuneById(id: number): Promise<Comune> {
  const res = await fetch(`${API_BASE}/comuni/${id}`);
  if (!res.ok) throw new Error(`Failed to fetch comune ${id}`);
  return res.json();
}

export async function findComuniAtCoords(
  lat: number,
  lng: number
): Promise<FindComuneResult> {
  const res = await fetch(`${API_BASE}/comuni/findAt?lat=${lat}&lng=${lng}`);
  if (!res.ok) throw new Error('Comune not found at coordinates');
  return res.json();
}

// Users endpoints
export async function getUsersList(): Promise<User[]> {
  const res = await fetch(`${API_BASE}/users`);
  if (!res.ok) throw new Error('Failed to fetch users');
  return res.json();
}

export async function getUserById(id: number): Promise<User> {
  const res = await fetch(`${API_BASE}/users/${id}`);
  if (!res.ok) throw new Error(`Failed to fetch user ${id}`);
  return res.json();
}

export async function createUser(data: {
  nome: string;
  email: string;
  phone: string;
}): Promise<User> {
  const res = await fetch(`${API_BASE}/users`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', ...getAuthHeaders() },
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error('Failed to create user');
  return res.json();
}

export async function updateUser(
  id: number,
  data: {
    nome?: string;
    email?: string;
    phone?: string;
  }
): Promise<User> {
  const res = await fetch(`${API_BASE}/users/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json', ...getAuthHeaders() },
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error(`Failed to update user ${id}`);
  return res.json();
}

export async function deleteUser(id: number): Promise<void> {
  const res = await fetch(`${API_BASE}/users/${id}`, {
    method: 'DELETE',
    headers: getAuthHeaders(),
  });
  if (!res.ok) throw new Error(`Failed to delete user ${id}`);
}

// Assegnazioni endpoints
export async function getAssegnazioni(): Promise<Assegnazione[]> {
  const res = await fetch(`${API_BASE}/assegnazioni`);
  if (!res.ok) throw new Error('Failed to fetch assegnazioni');
  return res.json();
}

export async function getAssegnazioneById(id: number): Promise<Assegnazione> {
  const res = await fetch(`${API_BASE}/assegnazioni/${id}`);
  if (!res.ok) throw new Error(`Failed to fetch assegnazione ${id}`);
  return res.json();
}

export async function createAssegnazione(
  user_id: number,
  comune_id: number
): Promise<Assegnazione> {
  const res = await fetch(`${API_BASE}/assegnazioni`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', ...getAuthHeaders() },
    body: JSON.stringify({ user_id, comune_id }),
  });
  if (!res.ok) throw new Error('Failed to create assegnazione');
  return res.json();
}

export async function deleteAssegnazione(id: number): Promise<void> {
  const res = await fetch(`${API_BASE}/assegnazioni/${id}`, {
    method: 'DELETE',
    headers: getAuthHeaders(),
  });
  if (!res.ok) throw new Error(`Failed to delete assegnazione ${id}`);
}

// Operatori endpoints
export async function getOperatori(): Promise<Operatore[]> {
  const res = await fetch(`${API_BASE}/operatori`);
  await throwIfNotOk(res, 'GET /operatori');
  return res.json();
}

export async function createOperatore(data: {
  nome: string;
  cognome: string;
  categoriaId: number;
  comuniIds: number[];
}): Promise<Operatore> {
  const res = await fetch(`${API_BASE}/operatori`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', ...getAuthHeaders() },
    body: JSON.stringify(data),
  });
  await throwIfNotOk(res, 'POST /operatori');
  return res.json();
}

export async function updateOperatore(
  id: number,
  data: { nome: string; cognome: string; categoriaId: number; comuniIds: number[] }
): Promise<Operatore> {
  const res = await fetch(`${API_BASE}/operatori/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json', ...getAuthHeaders() },
    body: JSON.stringify(data),
  });
  await throwIfNotOk(res, `PUT /operatori/${id}`);
  return res.json();
}

export async function deleteOperatore(id: number): Promise<void> {
  const res = await fetch(`${API_BASE}/operatori/${id}`, {
    method: 'DELETE',
    headers: getAuthHeaders(),
  });
  await throwIfNotOk(res, `DELETE /operatori/${id}`);
}

// Categorie endpoints
export async function getCategorie(): Promise<Categoria[]> {
  const res = await fetch(`${API_BASE}/categorie`);
  await throwIfNotOk(res, 'GET /categorie');
  return res.json();
}

export async function createCategoria(nome: string): Promise<Categoria> {
  const res = await fetch(`${API_BASE}/categorie`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', ...getAuthHeaders() },
    body: JSON.stringify({ nome }),
  });
  await throwIfNotOk(res, 'POST /categorie');
  return res.json();
}

export async function updateCategoria(id: number, nome: string): Promise<Categoria> {
  const res = await fetch(`${API_BASE}/categorie/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json', ...getAuthHeaders() },
    body: JSON.stringify({ nome }),
  });
  await throwIfNotOk(res, `PUT /categorie/${id}`);
  return res.json();
}

export async function deleteCategoria(id: number): Promise<void> {
  const res = await fetch(`${API_BASE}/categorie/${id}`, {
    method: 'DELETE',
    headers: getAuthHeaders(),
  });
  await throwIfNotOk(res, `DELETE /categorie/${id}`);
}

// Import endpoints
export async function importTrapani(): Promise<ImportResponse> {
  const res = await fetch(`${API_BASE}/import/trapani`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', ...getAuthHeaders() },
  });
  if (!res.ok) throw new Error('Failed to import comuni');
  return res.json();
}
