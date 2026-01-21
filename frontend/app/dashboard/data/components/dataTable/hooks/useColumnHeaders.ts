import { useMemo, useRef, useEffect } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { useVariableStore } from '@/stores/useVariableStore';
import { getVariableIcon } from '@/components/Common/iconHelper';
import type { Variable } from '@/types/Variable';

/**
 * Hook untuk mengelola header kolom dengan cache dan cleanup.
 * Memisahkan logika pembuatan header dari `useTableLayout`.
 */
export const useColumnHeaders = (displayNumCols: number, targetVisualDataCols: number) => {
  const variables = useVariableStore((state) => state.variables);

  // Cache HTML header kolom
  const headerCacheRef = useRef<Map<string, string>>(new Map());
  const lastVariablesHashRef = useRef<string>('');

  // Bersihkan cache saat unmount
  useEffect(() => {
    const cache = headerCacheRef.current;
    return () => {
      cache.clear();
    };
  }, []);

  // Buat peta variabel untuk lookup O(1)
  const variableMap = useMemo(() => {
    const map = new Map<number, Variable>();
    variables.forEach((v) => map.set(v.columnIndex, v));
    return map;
  }, [variables]);

  // Bangun header kolom dengan cache rendering
  const colHeaders = useMemo(() => {
    // Buat hash dari variables untuk deteksi perubahan
    const variablesHash = variables.map((v) => `${v.columnIndex}-${v.name}-${v.type}`).join('|');

    // Kosongkan cache jika variables berubah
    if (lastVariablesHashRef.current !== variablesHash) {
      headerCacheRef.current.clear();
      lastVariablesHashRef.current = variablesHash;
    }

    return Array.from({ length: displayNumCols }, (_, colIndex) => {
      const variable = variableMap.get(colIndex);
      if (variable) {
        const cacheKey = `${variable.columnIndex}-${variable.name}-${variable.type}`;

        // Cek cache terlebih dahulu
        const cached = headerCacheRef.current.get(cacheKey);
        if (cached !== undefined) {
          return cached;
        }

        // Render lalu simpan ke cache
        const icon = getVariableIcon(variable);
        const view = renderToStaticMarkup(icon);
        const headerHtml = `<div class="col-header-container">${view}<span class="colHeader">${variable.name}</span></div>`;

        headerCacheRef.current.set(cacheKey, headerHtml);
        return headerHtml;
      }
      if (colIndex < targetVisualDataCols) {
        return `var`; // Header kolom yang belum diinisialisasi
      }
      return ''; // Header kolom cadangan kosong
    });
  }, [variableMap, displayNumCols, targetVisualDataCols, variables]);

  return {
    colHeaders,
    variableMap,
  };
};
