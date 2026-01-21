import type React from 'react';
import { useCallback, useEffect, useRef } from 'react';
import { useVariableStore } from '@/stores/useVariableStore';
import { useDataStore } from '@/stores/useDataStore';
import type { HotTableRef } from '@handsontable/react-wrapper';
import { DEFAULT_COLUMN_WIDTH } from '../constants';

interface UseColumnSizingProps {
  hotTableRef: React.RefObject<HotTableRef>;
  actualNumRows: number;
  actualNumCols: number;
}

// Ambang dataset besar (matikan autoColumnSize bila terlampaui)
const AUTO_COLUMN_SIZE_THRESHOLD = {
  rows: 1000,
  cols: 50,
};

/**
 * Hook untuk mengelola lebar kolom optimal.
 * Hitung autoColumnSize sekali dan simpan ke `variable.columns` untuk hindari hitung ulang mahal.
 */
export const useColumnSizing = ({
  hotTableRef,
  actualNumRows,
  actualNumCols,
}: UseColumnSizingProps) => {
  const variables = useVariableStore((state) => state.variables);
  const data = useDataStore((state) => state.data);

  // Lacak kolom yang sudah dihitung lebarnya
  const columnSizingCalculatedRef = useRef<Set<number>>(new Set());
  const lastDataHashRef = useRef<string>('');

  // Tentukan apakah dataset terlalu besar untuk autoColumnSize
  const shouldUseAutoColumnSize =
    actualNumRows <= AUTO_COLUMN_SIZE_THRESHOLD.rows &&
    actualNumCols <= AUTO_COLUMN_SIZE_THRESHOLD.cols;

  // Hitung lebar optimal untuk kolom tertentu
  const calculateOptimalWidth = useCallback(
    (columnIndex: number): number => {
      const hotInstance = hotTableRef.current?.hotInstance;
      if (!hotInstance || !data || data.length === 0) {
        return DEFAULT_COLUMN_WIDTH;
      }

      try {
        // Ambil sampel data (maks 100 baris) demi performa
        const sampleSize = Math.min(data.length, 100);
        const sampleData = data.slice(0, sampleSize);

        // Hitung lebar berdasarkan konten
        let maxWidth = DEFAULT_COLUMN_WIDTH;

        // Perhitungkan lebar header
        const variable = variables.find((v) => v.columnIndex === columnIndex);
        if (variable?.name) {
          const headerWidth = variable.name.length * 8 + 40; // Estimasi lebar header
          maxWidth = Math.max(maxWidth, headerWidth);
        }

        // Perhitungkan lebar konten dari sampel data
        for (const row of sampleData) {
          const cellValue = row[columnIndex];
          if (cellValue !== null && cellValue !== undefined) {
            const contentWidth = String(cellValue).length * 8 + 20; // Estimasi lebar konten
            maxWidth = Math.max(maxWidth, contentWidth);
          }
        }

        // Batasi lebar maksimum agar kolom tidak berlebihan
        return Math.min(maxWidth, 300);
      } catch (error) {
        console.warn('Error calculating optimal width for column', columnIndex, error);
        return DEFAULT_COLUMN_WIDTH;
      }
    },
    [hotTableRef, data, variables],
  );

  // Perbarui lebar kolom untuk variabel yang masih default
  const updateColumnWidths = useCallback(async () => {
    if (!shouldUseAutoColumnSize || !data || data.length === 0) {
      return;
    }

    // Buat hash untuk mendeteksi perubahan data
    const dataHash = `${data.length}-${actualNumCols}-${variables.length}`;
    
    // Jika cache sudah direset (kosong), lanjutkan meskipun hash sama
    const cacheWasReset = columnSizingCalculatedRef.current.size === 0;
    
    if (lastDataHashRef.current === dataHash && !cacheWasReset) {
      return;
    }

    const variablesToUpdate = variables.filter((variable) => {
      // Update jika:
      // 1) Belum pernah dihitung dan masih default
      // 2) Data berubah dan masih default  
      // 3) Cache direset (untuk mendukung auto-width manual)
      return (
        (!columnSizingCalculatedRef.current.has(variable.columnIndex) &&
          variable.columns === DEFAULT_COLUMN_WIDTH) ||
        (lastDataHashRef.current !== dataHash && variable.columns === DEFAULT_COLUMN_WIDTH) ||
        cacheWasReset
      );
    });

    if (variablesToUpdate.length === 0 && !cacheWasReset) {
      lastDataHashRef.current = dataHash;
      return;
    }

    // Batch update demi performa
    const updates = variablesToUpdate.map((variable) => {
      const optimalWidth = calculateOptimalWidth(variable.columnIndex);
      columnSizingCalculatedRef.current.add(variable.columnIndex);

      return {
        identifier: variable.columnIndex,
        changes: { columns: optimalWidth },
      };
    });

    if (updates.length > 0) {
      try {
        await useVariableStore.getState().updateMultipleVariables(updates);
        lastDataHashRef.current = dataHash;
      } catch (error) {
        console.error('Error updating column widths:', error);
      }
    }
  }, [shouldUseAutoColumnSize, data, actualNumCols, variables, calculateOptimalWidth]);

  // Efek untuk memicu perhitungan lebar kolom
  useEffect(() => {
    // Tunda sedikit untuk memastikan Handsontable sudah ter-render
    const timeoutId = setTimeout(() => {
      updateColumnWidths();
    }, 100);

    return () => clearTimeout(timeoutId);
  }, [updateColumnWidths]);

  // Reset cache perhitungan saat variabel berubah drastis
  useEffect(() => {
    const currentVariableIndices = new Set(variables.map((v) => v.columnIndex));
    const cachedIndices = Array.from(columnSizingCalculatedRef.current);

    // Hapus cache untuk variabel yang sudah tidak ada
    cachedIndices.forEach((index) => {
      if (!currentVariableIndices.has(index)) {
        columnSizingCalculatedRef.current.delete(index);
      }
    });
  }, [variables]);

  // Fungsi untuk reset cache (dipakai tombol auto-width)
  const resetColumnSizingCache = useCallback(() => {
    columnSizingCalculatedRef.current.clear();
    lastDataHashRef.current = '';
  }, []);

  return {
    shouldUseAutoColumnSize,
    updateColumnWidths,
    resetColumnSizingCache,
  };
};
