'use client';

import { useState } from 'react';
import { Plus, Pencil, Trash2, Check, X, AlertCircle } from 'lucide-react';
import { Categoria } from '@/types';
import { createCategoria, updateCategoria, deleteCategoria } from '@/lib/api';

interface Props {
  categorie: Categoria[];
  onMutate: () => void;
}

const inputClass =
  'border border-gray-300 rounded-lg px-3 py-2 text-sm text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500';

export default function CategorieSection({ categorie, onMutate }: Props) {
  const [newNome, setNewNome] = useState('');
  const [editingId, setEditingId] = useState<number | null>(null);
  const [editingNome, setEditingNome] = useState('');
  const [deletingId, setDeletingId] = useState<number | null>(null);
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleAdd = async () => {
    const nome = newNome.trim();
    if (!nome) return;
    setIsSaving(true);
    setError(null);
    try {
      await createCategoria(nome);
      setNewNome('');
      onMutate();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Errore durante la creazione');
    } finally {
      setIsSaving(false);
    }
  };

  const handleEdit = (cat: Categoria) => {
    setEditingId(cat.id);
    setEditingNome(cat.nome);
    setError(null);
  };

  const handleSaveEdit = async () => {
    if (!editingId || !editingNome.trim()) return;
    setIsSaving(true);
    setError(null);
    try {
      await updateCategoria(editingId, editingNome.trim());
      setEditingId(null);
      onMutate();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Errore durante la modifica');
    } finally {
      setIsSaving(false);
    }
  };

  const handleDelete = async (id: number) => {
    setDeletingId(id);
    setError(null);
    try {
      await deleteCategoria(id);
      onMutate();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Errore durante l\'eliminazione');
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <div className="bg-white rounded-xl border border-gray-200 p-6">
      <h2 className="text-lg font-bold text-gray-900 mb-4">Gestione categorie</h2>

      {/* Add new */}
      <div className="flex gap-2 mb-3">
        <input
          value={newNome}
          onChange={(e) => setNewNome(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleAdd()}
          placeholder="Nuova categoria..."
          className={`flex-1 ${inputClass}`}
        />
        <button
          onClick={handleAdd}
          disabled={isSaving || !newNome.trim()}
          className="flex items-center gap-1 bg-blue-600 hover:bg-blue-700 disabled:opacity-50 text-white text-sm font-medium px-3 py-2 rounded-lg transition-colors whitespace-nowrap"
        >
          <Plus className="w-4 h-4" />
          Aggiungi
        </button>
      </div>

      {error && (
        <div className="flex items-start gap-2 p-3 bg-red-50 border border-red-200 rounded-lg mb-3">
          <AlertCircle className="w-4 h-4 text-red-600 mt-0.5 flex-shrink-0" />
          <p className="text-red-700 text-sm">{error}</p>
        </div>
      )}

      {/* List */}
      <div className="space-y-2">
        {categorie.length === 0 && (
          <p className="text-sm text-gray-500 py-2">Nessuna categoria</p>
        )}
        {categorie.map((cat) => (
          <div
            key={cat.id}
            className="flex items-center gap-2 px-3 py-2 rounded-lg border border-gray-100 hover:border-gray-200 bg-gray-50"
          >
            {editingId === cat.id ? (
              <>
                <input
                  autoFocus
                  value={editingNome}
                  onChange={(e) => setEditingNome(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') handleSaveEdit();
                    if (e.key === 'Escape') setEditingId(null);
                  }}
                  className={`flex-1 text-sm text-gray-900 border border-gray-300 rounded px-2 py-1 focus:outline-none focus:ring-2 focus:ring-blue-500`}
                />
                <button
                  onClick={handleSaveEdit}
                  disabled={isSaving}
                  className="text-green-600 hover:text-green-700 p-1"
                >
                  <Check className="w-4 h-4" />
                </button>
                <button
                  onClick={() => setEditingId(null)}
                  className="text-gray-400 hover:text-gray-600 p-1"
                >
                  <X className="w-4 h-4" />
                </button>
              </>
            ) : (
              <>
                <span className="flex-1 text-sm text-gray-800">{cat.nome}</span>
                <button
                  onClick={() => handleEdit(cat)}
                  className="text-gray-400 hover:text-blue-600 p-1 transition-colors"
                  title="Rinomina"
                >
                  <Pencil className="w-4 h-4" />
                </button>
                <button
                  onClick={() => handleDelete(cat.id)}
                  disabled={deletingId === cat.id}
                  className="text-gray-400 hover:text-red-600 p-1 transition-colors disabled:opacity-50"
                  title="Elimina"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
