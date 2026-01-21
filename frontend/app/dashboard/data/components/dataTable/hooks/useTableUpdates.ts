import { useCallback, useMemo, useRef } from 'react';
import { useDataStore } from '@/stores/useDataStore';
import { useVariableStore } from '@/stores/useVariableStore';
import { useStoreMediator } from '@/stores/useStoreMediator';
import type { Variable } from '@/types/Variable';
import { toast } from 'sonner';
import type Handsontable from 'handsontable';
import type { CellUpdate } from '@/stores/useDataStore';
import type { StoreMediatorState } from '@/stores/useStoreMediator';

/** Buat variabel baru saat data ditempel ke kolom kosong (spare columns). */
async function handleNewColumns(
  updates: CellUpdate[],
  currentVariables: Variable[],
  mediator: Pick<StoreMediatorState, 'emit'>,
) {
  const addVariablesAction = useVariableStore.getState().addVariables;

  const actualNumCols =
    currentVariables.length > 0 ? Math.max(...currentVariables.map((v) => v.columnIndex)) + 1 : 0;
  const maxCol = updates.reduce((max, u) => Math.max(max, u.col), -1);

  if (maxCol < actualNumCols) return;

  const newColIndices = Array.from(
    { length: maxCol - actualNumCols + 1 },
    (_, i) => actualNumCols + i,
  );

  // Kelompokkan update berdasarkan indeks kolom baru
  const updatesByCol: Record<number, Array<string | number>> = {};
  updates.forEach(({ col, value }) => {
    if (col >= actualNumCols) {
      (updatesByCol[col] ||= []).push(value);
    }
  });

  // Buat satu definisi variabel untuk tiap kolom baru, infer tipe dari datanya.
  const newVariableDefinitions = newColIndices.map((colIndex) => {
    const vals = updatesByCol[colIndex] || [];
    const isNumericOnly = vals.every((v) => {
      if (v === null || String(v).trim() === '') return true; // Treat empty as conforming
      const num = typeof v === 'number' ? v : Number(String(v).replace(/,/g, ''));
      return !isNaN(num);
    });

    const newVar: Partial<Variable> = {
      columnIndex: colIndex,
      type: isNumericOnly ? 'NUMERIC' : 'STRING',
    };
    return newVar;
  });

  try {
    // Kirim definisi dan datanya sekaligus (atomik)
    await addVariablesAction(newVariableDefinitions, updates);

    // Beritahu mediator bahwa struktur berubah
    mediator.emit({
      type: 'STRUCTURE_CHANGED',
      payload: { source: 'variables' },
    });
  } catch (error) {
    console.error('Failed to add new variables/columns:', error);
    toast.error('Error Creating Columns: Could not add new columns automatically.');
  }
}

/**
 * Hook untuk mengelola update data dari event perubahan Handsontable.
 * Menangani validasi, pemaksaan tipe, dan penyimpanan state.
 */
export const useTableUpdates = (viewMode: 'numeric' | 'label') => {
  // Gunakan subscription selektif agar minim re-render
  const variables = useVariableStore((state) => state.variables);
  const updateCells = useDataStore((state) => state.updateCells);
  const updateMultipleFields = useVariableStore((state) => state.updateMultipleFields);
  const mediator = useStoreMediator();

  // Memoisasi map variabel untuk performa
  const variableMap = useMemo(() => new Map(variables.map((v) => [v.columnIndex, v])), [variables]);

  // Debounce adaptif: delay berbeda untuk operasi tunggal vs massal
  const pendingUpdatesRef = useRef<CellUpdate[]>([]);
  const updateTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  const adaptiveUpdateCells = useMemo(() => {
    return (updates: CellUpdate[]) => {
      // Tambahkan ke antrean update
      pendingUpdatesRef.current.push(...updates);

      // Hapus timeout yang ada
      if (updateTimeoutRef.current) {
        clearTimeout(updateTimeoutRef.current);
      }

      // Tentukan delay berdasarkan jenis operasi
      const isBulkOperation = pendingUpdatesRef.current.length > 5;
      const delay = isBulkOperation ? 500 : 50; // 50ms sel tunggal, 500ms massal

      updateTimeoutRef.current = setTimeout(() => {
        const batchedUpdates = [...pendingUpdatesRef.current];
        pendingUpdatesRef.current = []; // Kosongkan antrean

        if (batchedUpdates.length > 0) {
          updateCells(batchedUpdates);
        }
      }, delay);
    };
  }, [updateCells]);

  const handleBeforeChange = useCallback(
    (
      changes: Handsontable.CellChange[] | null,
      source: Handsontable.ChangeSource,
    ): void | boolean => {
      if (source === 'loadData' || !changes) {
        return;
      }

      for (const change of changes) {
        if (!change) continue;
        const [, , , newValue] = change;
        const col = change[1] as number;
        const variable = variableMap.get(col);

        if (variable?.type === 'STRING' && newValue && newValue.length > variable.width) {
          change[3] = newValue.substring(0, variable.width);
        } else if (variable?.type === 'DATE' && newValue && typeof newValue === 'string') {
          // Parse manual DD-MM-YYYY untuk hindari ambiguitas `new Date()`
          const parts = newValue.match(/^(\d{1,2})[-\/.](\d{1,2})[-\/.](\d{4})$/);
          if (parts) {
            const day = parseInt(parts[1], 10);
            const month = parseInt(parts[2], 10);
            const year = parseInt(parts[3], 10);

            // Validasi tanggal hasil parsing (contoh: cek 30 Feb)
            const testDate = new Date(year, month - 1, day);
            if (
              testDate.getFullYear() === year &&
              testDate.getMonth() === month - 1 &&
              testDate.getDate() === day
            ) {
              // Jika valid, format ulang ke DD-MM-YYYY dengan padding
              change[3] = `${String(day).padStart(2, '0')}-${String(month).padStart(2, '0')}-${year}`;
            }
          }
          // Jika format tidak valid, validator akan menangkapnya nanti.
        }
      }
    },
    [variableMap],
  );

  const handleAfterChange = useCallback(
    async (changes: Handsontable.CellChange[] | null, source: Handsontable.ChangeSource) => {
      if (!changes || source === 'loadData' || source === 'updateData') {
        return;
      }

      try {
        const validUpdates: CellUpdate[] = changes
          .filter(
            (change): change is Handsontable.CellChange => !!change && change[2] !== change[3],
          )
          .map(([row, col, , newValue]) => {
            const columnIdx = col as number;
            let valueToSave: string | number =
              typeof newValue === 'number' ? newValue : String(newValue ?? '');

            if (viewMode === 'label') {
              const variable = variableMap.get(columnIdx);
              if (variable?.values?.length && newValue !== null && newValue !== undefined) {
                const sNewValue = String(newValue).trim();
                
                // Jika string kosong setelah trim, simpan sebagai string kosong
                if (sNewValue === '') {
                  valueToSave = '';
                } else {
                  // Buat peta label untuk lookup O(1) (case-insensitive)
                  const labelMap = new Map(variable.values.map((v) => [v.label.toLowerCase(), v]));

                  // Coba cocokkan label terlebih dulu (abaikan kapitalisasi)
                  const labelMatch = labelMap.get(sNewValue.toLowerCase());

                  if (labelMatch) {
                    valueToSave = labelMatch.value;
                  } else {
                    // Periksa apakah input sudah berupa angka yang valid
                    const numValue = Number(sNewValue);
                    if (!isNaN(numValue) && isFinite(numValue)) {
                      // Periksa apakah angka ini ada dalam daftar values
                      const valueExists = variable.values.some((v) => v.value === numValue || v.value === sNewValue);
                      if (valueExists || !variable.values.some((v) => typeof v.value === 'number')) {
                        valueToSave = numValue;
                      } else {
                        // Angka tidak ada dalam daftar, tapi bisa jadi valid untuk variabel numerik
                        valueToSave = numValue;
                      }
                    } else {
                      // Bukan label dan bukan angka valid, biarkan validator menangani
                      valueToSave = sNewValue;
                    }
                  }
                }
              }
            }
            return { row, col: columnIdx, value: valueToSave } as CellUpdate;
          });

        if (validUpdates.length === 0) return;

        const actualNumCols =
          variables.length > 0 ? Math.max(...variables.map((v) => v.columnIndex)) + 1 : 0;

        const updatesForNewCols = validUpdates.filter((u) => u.col >= actualNumCols);
        const updatesForExistingCols = validUpdates.filter((u) => u.col < actualNumCols);

        // Tangani pembuatan kolom baru beserta data awalnya secara atomik
        if (updatesForNewCols.length > 0) {
          await handleNewColumns(updatesForNewCols, variables, mediator);
        }

        // Tangani update untuk kolom yang sudah ada dengan debounce adaptif
        if (updatesForExistingCols.length > 0) {
          adaptiveUpdateCells(updatesForExistingCols);
        }
      } catch (error) {
        console.error('Error processing changes:', error);
        toast.error('Perubahan Anda tidak dapat disimpan.');
      }
    },
    [variableMap, adaptiveUpdateCells, viewMode, mediator, variables],
  );

  const handleAfterColumnResize = useCallback(
    (newSize: number, col: number) => {
      // Buat map variabel untuk lookup O(1)
      const variableMap = new Map(variables.map((v) => [v.columnIndex, v]));
      const variable = variableMap.get(col);
      if (variable && variable.columns !== newSize) {
        const newWidth = Math.max(20, newSize);
        updateMultipleFields(variable.name, { columns: newWidth });
      }
    },
    [variables, updateMultipleFields],
  );

  const handleAfterValidate = (
    _isValid: boolean,
    _value: unknown,
    _row: number,
    _prop: number | string,
  ) => {
    // Saat ini tidak melakukan apa-apa; disimpan untuk efek samping validasi di masa depan
    void _isValid;
    void _value;
    void _row;
    void _prop;
  };

  return {
    handleBeforeChange,
    handleAfterChange,
    handleAfterColumnResize,
    handleAfterValidate,
  };
};
