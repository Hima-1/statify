import type React from 'react';
import type Handsontable from 'handsontable';
import type { HotTableRef } from '@handsontable/react-wrapper';
import { useMemo, useCallback } from 'react';
import { useTableRefStore } from '@/stores/useTableRefStore';
import { useTableLayout } from './useTableLayout';
import { useTableUpdates } from './useTableUpdates';
import { useContextMenuLogic } from './useContextMenuLogic';

/**
 * Hook utama untuk komponen DataTable.
 * Menggabungkan beberapa hook untuk mengelola layout, update, dan context menu.
 */
export const useDataTableLogic = (hotTableRef: React.RefObject<HotTableRef>) => {
  // No-op performance wrappers (was useDataTablePerformance)
  const measureRender = useCallback((fn: () => void) => {
    fn();
  }, []);
  const measureUpdate = useCallback(async <T>(fn: () => Promise<T>): Promise<T> => fn(), []);

  // 1) Ambil viewMode dari store
  const { viewMode } = useTableRefStore();

  // 2) Bangun layout tabel (dimensi, header, data display, konfigurasi kolom)
  const {
    actualNumRows,
    actualNumCols,
    displayNumRows,
    displayNumCols,
    colHeaders,
    columns,
    displayData,
  } = useTableLayout();

  // 3) Siapkan handler update
  const {
    handleBeforeChange: originalHandleBeforeChange,
    handleAfterChange: originalHandleAfterChange,
    handleAfterColumnResize,
    handleAfterValidate,
  } = useTableUpdates(viewMode);

  // 4) Bungkus handler dengan pemantauan performa
  const updateHandlers = useMemo(
    () => ({
      handleBeforeChange: (
        changes: (Handsontable.CellChange | null)[],
        source: Handsontable.ChangeSource,
      ) => {
        measureRender(() => {
          // HotTable bisa memberi elemen null; normalisasi dengan menghapus null.
          const normalized = (changes?.filter(Boolean) ?? []) as Handsontable.CellChange[];
          originalHandleBeforeChange(normalized, source);
        });
      },
      handleAfterChange: (
        changes: Handsontable.CellChange[] | null,
        source: Handsontable.ChangeSource,
      ) => {
        void measureUpdate(() => originalHandleAfterChange(changes, source));
      },
      handleAfterColumnResize,
      handleAfterValidate,
    }),
    [
      measureRender,
      measureUpdate,
      originalHandleBeforeChange,
      originalHandleAfterChange,
      handleAfterColumnResize,
      handleAfterValidate,
    ],
  );

  // 5) Siapkan context menu
  const { contextMenuConfig, isRangeSelected } = useContextMenuLogic({
    hotTableRef,
    actualNumRows,
    actualNumCols,
  });

  // 6) Memoisasi data layout agar tidak sering re-render
  const memoizedLayoutData = useMemo(
    () => ({
      actualNumRows,
      actualNumCols,
      displayNumRows,
      displayNumCols,
      colHeaders,
      columns,
      displayData,
    }),
    [
      actualNumRows,
      actualNumCols,
      displayNumRows,
      displayNumCols,
      colHeaders,
      columns,
      displayData,
    ],
  );

  // 7) Memoisasi data context menu secara terpisah
  const contextMenuData = useMemo(
    () => ({
      contextMenuConfig,
      isRangeSelected,
    }),
    [contextMenuConfig, isRangeSelected],
  );

  // 8) Kembalikan objek gabungan dengan pembuatan ulang minimal
  return useMemo(
    () => ({
      ...memoizedLayoutData,
      ...updateHandlers,
      ...contextMenuData,
    }),
    [memoizedLayoutData, updateHandlers, contextMenuData],
  );
};
