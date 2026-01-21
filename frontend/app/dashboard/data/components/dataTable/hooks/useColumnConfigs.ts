import { useMemo } from 'react';
import { useTableRefStore } from '@/stores/useTableRefStore';
import type { Variable } from '@/types/Variable';
import type Handsontable from 'handsontable';
import { getColumnConfig } from '../utils/utils';

/**
 * Hook untuk mengelola konfigurasi kolom.
 * Memisahkan pembuatan konfigurasi dari `useTableLayout`.
 */
export const useColumnConfigs = (variableMap: Map<number, Variable>, displayNumCols: number) => {
  const { viewMode } = useTableRefStore();

  // Bangun konfigurasi kolom untuk Handsontable
  const columns = useMemo<Handsontable.ColumnSettings[]>(() => {
    return Array.from({ length: displayNumCols }, (_, colIndex) => {
      const variable = variableMap.get(colIndex);
      return getColumnConfig(variable, viewMode);
    });
  }, [variableMap, displayNumCols, viewMode]);

  return {
    columns,
  };
};
