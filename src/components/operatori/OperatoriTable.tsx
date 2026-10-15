'use client';

import { useState } from 'react';
import { Pencil, Trash2, Plus, Search } from 'lucide-react';
import { Operatore, Categoria } from '@/types';
import OperatoreModal from './OperatoreModal';
import DeleteConfirmDialog from './DeleteConfirmDialog';
import {
  createOperatore,
  updateOperatore,
  deleteOperatore,
} from '@/lib/api';

interface Props {
  operatori: Operatore[];
  categorie: Categoria[];
  isLoading: boolean;
  onMutate: () => void;
}

export default function OperatoriTable({
  operatori,
  categorie,
  isLoading,
  onMutate,
}: Props) {
  const [search, setSearch] = useState('');
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<Operatore | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<Operatore | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);

  const filtered = operatori.filter(
    (o) =>
      `${o.cognome} ${o.nome}`.toLowerCase().includes(search.toLowerCase()) ||
      o.categoria.nome.toLowerCase().includes(search.toLowerCase()) ||
      o.comuni.some((c) => c.nome.toLowerCase().includes(search.toLowerCase()))
  );

  const handleOpenNew = () => {
    setEditing(null);
    setModalOpen(true);
  };

  const handleOpenEdit = (op: Operatore) => {
    setEditing(op);
    setModalOpen(true);
  };

  const handleSave = async (data: {
    nome: string;
    cognome: string;
    categoriaId: number;
    comuniIds: number[];
  }) => {
    if (editing) {
      await updateOperatore(editing.id, data);
    } else {
      await createOperatore(data);
    }
    onMutate();
  };

  const handleDelete = async () => {
    if (!deleteTarget) return;
    setIsDeleting(true);
    try {
      await deleteOperatore(deleteTarget.id);
      setDeleteTarget(null);
      onMutate();
    } finally {
      setIsDeleting(false);
    }
  };

  return (
    <>
      <div className="bg-white rounded-xl border border-gray-200">
        {/* Toolbar */}
        <div className="flex items-center justify-between gap-4 p-4 border-b border-gray-200">
          <div className="relative flex-1 max-w-xs">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Cerca per nome, categoria, comune..."
              className="w-full pl-9 pr-3 py-2 border border-gray-300 rounded-lg text-sm text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <button
            onClick={handleOpenNew}
            className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium px-4 py-2 rounded-lg transition-colors"
          >
            <Plus className="w-4 h-4" />
            Nuovo operatore
          </button>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          {isLoading ? (
            <div className="flex justify-center py-12">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600" />
            </div>
          ) : filtered.length === 0 ? (
            <div className="text-center py-12 text-gray-500 text-sm">
              {search ? 'Nessun risultato trovato.' : 'Nessun operatore presente.'}
            </div>
          ) : (
            <table className="w-full text-sm">
              <thead>
                <tr className="text-left text-xs font-semibold text-gray-500 uppercase tracking-wide border-b border-gray-200">
                  <th className="px-4 py-3">Nome</th>
                  <th className="px-4 py-3">Categoria</th>
                  <th className="px-4 py-3">Comune</th>
                  <th className="px-4 py-3 w-24"></th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {filtered.map((op) => (
                  <tr key={op.id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-4 py-3 font-medium text-gray-900">{op.cognome} {op.nome}</td>
                    <td className="px-4 py-3">
                      <span className="inline-block bg-blue-100 text-blue-800 text-xs font-medium px-2.5 py-0.5 rounded-full">
                        {op.categoria.nome}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-gray-600">
                      {op.comuni.length === 0
                        ? <span className="text-gray-400 italic">Nessuno</span>
                        : op.comuni.map((c) => (
                            <span
                              key={c.id}
                              className="inline-block bg-gray-100 text-gray-700 text-xs px-2 py-0.5 rounded mr-1 mb-0.5"
                            >
                              {c.nome}
                            </span>
                          ))}
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-1 justify-end">
                        <button
                          onClick={() => handleOpenEdit(op)}
                          className="text-gray-400 hover:text-blue-600 p-1.5 rounded transition-colors"
                          title="Modifica"
                        >
                          <Pencil className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => setDeleteTarget(op)}
                          className="text-gray-400 hover:text-red-600 p-1.5 rounded transition-colors"
                          title="Elimina"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>

        {!isLoading && filtered.length > 0 && (
          <div className="px-4 py-3 border-t border-gray-200 text-xs text-gray-500">
            {filtered.length} operator{filtered.length === 1 ? 'e' : 'i'}
            {search && ` su ${operatori.length} totali`}
          </div>
        )}
      </div>

      <OperatoreModal
        open={modalOpen}
        onOpenChange={setModalOpen}
        operatore={editing}
        categorie={categorie}
        onSave={handleSave}
      />

      {deleteTarget && (
        <DeleteConfirmDialog
          open={!!deleteTarget}
          onOpenChange={(open) => !open && setDeleteTarget(null)}
          nome={`${deleteTarget.cognome} ${deleteTarget.nome}`}
          onConfirm={handleDelete}
          isDeleting={isDeleting}
        />
      )}
    </>
  );
}
