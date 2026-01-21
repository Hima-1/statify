import type Handsontable from 'handsontable';
import type { DataRow } from '@/types/Data';
import { useTableDimensions } from './useTableDimensions';
import { useColumnHeaders } from './useColumnHeaders';
import { useColumnConfigs } from './useColumnConfigs';
import { useDisplayData } from './useDisplayData';

/**
 * Hook hasil refactor untuk menurunkan kompleksitas dan mencegah kebocoran memori.
 * Tersusun dari hooks kecil untuk pemisahan tanggung jawab yang jelas.
 *
 * @returns Properti yang diperlukan untuk merender instance Handsontable
 */
type UseTableLayoutResult = {
  // Dimensions
  actualNumRows: number;
  actualNumCols: number;
  displayNumRows: number;
  displayNumCols: number;
  // Structure
  colHeaders: string[];
  columns: Handsontable.ColumnSettings[];
  displayData: DataRow[];
};

export const useTableLayout = (): UseTableLayoutResult => {
  // 1. Hitung dimensi tabel
  const dimensions = useTableDimensions();
  const {
    actualNumRows,
    actualNumCols,
    targetVisualDataRows,
    targetVisualDataCols,
    displayNumRows,
    displayNumCols,
  } = dimensions;

  // 2. Bangun header kolom dengan cache dan cleanup
  const { colHeaders, variableMap } = useColumnHeaders(displayNumCols, targetVisualDataCols);

  // 3. Bangun konfigurasi kolom
  const { columns } = useColumnConfigs(variableMap, displayNumCols);

  // 4. Bangun matriks data tampilan
  const { displayData } = useDisplayData(
    actualNumRows,
    actualNumCols,
    targetVisualDataRows,
    targetVisualDataCols,
  );

  // 5. Kembalikan semua nilai terhitung
  return {
    // Dimensions
    actualNumRows,
    actualNumCols,
    displayNumRows,
    displayNumCols,
    // Structure
    colHeaders,
    columns,
    displayData,
  };
};
