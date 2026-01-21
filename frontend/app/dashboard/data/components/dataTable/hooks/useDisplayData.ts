import { useMemo, useRef, useEffect } from 'react';
import { useDataStore } from '@/stores/useDataStore';
import type { DataRow } from '@/types/Data';

/**
 * Hook untuk mengelola matriks data tampilan dengan cache dan cleanup.
 * Memisahkan konstruksi matriks dari `useTableLayout`.
 */
export const useDisplayData = (
  actualNumRows: number,
  actualNumCols: number,
  targetVisualDataRows: number,
  targetVisualDataCols: number,
) => {
  const data = useDataStore((state) => state.data);

  // Cache hash data dan matriks
  const dataHashRef = useRef<string>('');
  const cachedDisplayDataRef = useRef<DataRow[]>([]);

  // Bersihkan cache saat unmount
  useEffect(() => {
    return () => {
      cachedDisplayDataRef.current = [];
      dataHashRef.current = '';
    };
  }, []);

  // Bangun matriks data tampilan dengan memoisasi
  const displayData = useMemo(() => {
    // Buat hash ringan dari data untuk deteksi perubahan
    const dataHash = `${actualNumRows}-${actualNumCols}-${targetVisualDataRows}-${targetVisualDataCols}-${data?.length || 0}`;

    // Hanya buat ulang matriks jika dimensi/struktur benar-benar berubah
    if (dataHashRef.current === dataHash && cachedDisplayDataRef.current.length > 0) {
      return cachedDisplayDataRef.current;
    }

    // Pra-alokasi matriks untuk performa
    const matrix: DataRow[] = new Array(targetVisualDataRows);
    for (let i = 0; i < targetVisualDataRows; i++) {
      matrix[i] = new Array(targetVisualDataCols).fill(null);
    }

    // Salin data yang ada saja, hindari iterasi tidak perlu
    if (data && data.length > 0) {
      const rowsToCopy = Math.min(actualNumRows, targetVisualDataRows);
      for (let i = 0; i < rowsToCopy; i++) {
        if (data[i]) {
          const colsToCopy = Math.min(data[i].length, targetVisualDataCols);
          for (let j = 0; j < colsToCopy; j++) {
            matrix[i][j] = data[i][j] ?? null;
          }
        }
      }
    }

    // Simpan ke cache
    dataHashRef.current = dataHash;
    cachedDisplayDataRef.current = matrix;

    return matrix;
  }, [data, actualNumRows, actualNumCols, targetVisualDataRows, targetVisualDataCols]);

  return {
    displayData,
  };
};
