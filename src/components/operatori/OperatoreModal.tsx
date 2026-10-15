'use client';

import { useEffect, useState } from 'react';
import * as Dialog from '@radix-ui/react-dialog';
import { X, AlertCircle } from 'lucide-react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Operatore, Categoria } from '@/types';
import { useComuniData } from '@/hooks/useComuniData';

const schema = z.object({
  nome: z.string().min(1, 'Il nome è obbligatorio'),
  cognome: z.string().min(1, 'Il cognome è obbligatorio'),
  categoriaId: z.coerce.number().min(1, 'Seleziona una categoria'),
  comuniIds: z.array(z.coerce.number()).min(1, 'Seleziona almeno un comune'),
});

type FormData = z.infer<typeof schema>;

interface Props {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  operatore: Operatore | null;
  categorie: Categoria[];
  onSave: (data: FormData) => Promise<void>;
}

const inputClass =
  'w-full border border-gray-300 rounded-lg px-3 py-2 text-sm text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500';

export default function OperatoreModal({
  open,
  onOpenChange,
  operatore,
  categorie,
  onSave,
}: Props) {
  const { comuni } = useComuniData();
  const [saveError, setSaveError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<FormData>({
    resolver: zodResolver(schema),
  });

  const selectedComuniIds: number[] = watch('comuniIds') ?? [];

  useEffect(() => {
    if (open) {
      setSaveError(null);
      reset(
        operatore
          ? {
              nome: operatore.nome,
              cognome: operatore.cognome,
              categoriaId: operatore.categoria.id,
              comuniIds: operatore.comuni.map((c) => c.id),
            }
          : { nome: '', cognome: '', categoriaId: 0, comuniIds: [] }
      );
    }
  }, [open, operatore, reset]);

  const toggleComune = (id: number) => {
    const current = selectedComuniIds;
    const next = current.includes(id)
      ? current.filter((x) => x !== id)
      : [...current, id];
    setValue('comuniIds', next, { shouldValidate: true });
  };

  const onSubmit = async (data: FormData) => {
    try {
      setSaveError(null);
      await onSave(data);
      onOpenChange(false);
    } catch (err) {
      setSaveError(err instanceof Error ? err.message : 'Errore durante il salvataggio');
    }
  };

  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 bg-black/40 z-[10000]" />
        <Dialog.Content className="fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 bg-white rounded-xl shadow-2xl w-full max-w-md p-6 z-[10001]">
          <div className="flex items-center justify-between mb-6">
            <Dialog.Title className="text-lg font-bold text-gray-900">
              {operatore ? 'Modifica operatore' : 'Nuovo operatore'}
            </Dialog.Title>
            <Dialog.Close className="text-gray-400 hover:text-gray-600 transition-colors">
              <X className="w-5 h-5" />
            </Dialog.Close>
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Cognome
                </label>
                <input
                  {...register('cognome')}
                  className={inputClass}
                  placeholder="Rossi"
                />
                {errors.cognome && (
                  <p className="text-red-600 text-xs mt-1">{errors.cognome.message}</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Nome
                </label>
                <input
                  {...register('nome')}
                  className={inputClass}
                  placeholder="Mario"
                />
                {errors.nome && (
                  <p className="text-red-600 text-xs mt-1">{errors.nome.message}</p>
                )}
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Categoria
              </label>
              <select
                {...register('categoriaId')}
                className={`${inputClass} bg-white`}
              >
                <option value={0}>Seleziona categoria...</option>
                {categorie.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.nome}
                  </option>
                ))}
              </select>
              {errors.categoriaId && (
                <p className="text-red-600 text-xs mt-1">{errors.categoriaId.message}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Comuni{' '}
                {selectedComuniIds.length > 0 && (
                  <span className="text-blue-600 font-normal">
                    ({selectedComuniIds.length} selezionati)
                  </span>
                )}
              </label>
              <div className="border border-gray-300 rounded-lg max-h-40 overflow-y-auto divide-y divide-gray-100">
                {comuni.map((c) => {
                  const checked = selectedComuniIds.includes(c.id);
                  return (
                    <label
                      key={c.id}
                      className="flex items-center gap-2 px-3 py-2 cursor-pointer hover:bg-gray-50 transition-colors"
                    >
                      <input
                        type="checkbox"
                        checked={checked}
                        onChange={() => toggleComune(c.id)}
                        className="accent-blue-600"
                      />
                      <span className="text-sm text-gray-800">{c.nome}</span>
                    </label>
                  );
                })}
              </div>
              {errors.comuniIds && (
                <p className="text-red-600 text-xs mt-1">{errors.comuniIds.message}</p>
              )}
            </div>

            {saveError && (
              <div className="flex items-start gap-2 p-3 bg-red-50 border border-red-200 rounded-lg">
                <AlertCircle className="w-4 h-4 text-red-600 mt-0.5 flex-shrink-0" />
                <p className="text-red-700 text-sm">{saveError}</p>
              </div>
            )}

            <div className="flex gap-3 pt-2">
              <Dialog.Close
                type="button"
                className="flex-1 border border-gray-300 text-gray-700 font-medium py-2 px-4 rounded-lg hover:bg-gray-50 transition-colors text-sm"
              >
                Annulla
              </Dialog.Close>
              <button
                type="submit"
                disabled={isSubmitting}
                className="flex-1 bg-blue-600 hover:bg-blue-700 disabled:opacity-50 text-white font-medium py-2 px-4 rounded-lg transition-colors text-sm"
              >
                {isSubmitting ? 'Salvataggio...' : 'Salva'}
              </button>
            </div>
          </form>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
