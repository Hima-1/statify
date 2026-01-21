import Handsontable from 'handsontable';
import type { VariableAlign } from '@/types/Variable';

export interface ContextMenuHandlers {
  insertRow: (above: boolean) => void;
  insertColumn: (left: boolean) => void;
  removeRow: () => void;
  removeColumn: () => void;
  applyAlignment: (alignment: VariableAlign) => void;
  clearColumn: () => void;
  isRangeSelected: () => boolean;
}

// Cache konfigurasi menu agar tidak dibuat ulang
const menuConfigCache = new WeakMap<
  ContextMenuHandlers,
  Handsontable.GridSettings['contextMenu']
>();

/**
 * Mengembalikan konfigurasi context menu Handsontable yang di-cache berdasarkan handler.
 * Memakai WeakMap agar objek tidak dibuat ulang ketika handler tidak berubah.
 */
export function getContextMenuConfig(
  handlers: ContextMenuHandlers,
): Handsontable.GridSettings['contextMenu'] {
  // Cek cache terlebih dahulu
  const cached = menuConfigCache.get(handlers);
  if (cached) {
    return cached;
  }

  const {
    insertRow,
    insertColumn,
    removeRow,
    removeColumn,
    applyAlignment,
    clearColumn,
    isRangeSelected,
  } = handlers;
  const SEP = Handsontable.plugins.ContextMenu.SEPARATOR;

  const config = {
    items: {
      // Operasi baris
      row_above: {
        name: 'Insert row above',
        callback: () => insertRow(true),
        disabled: () => !isRangeSelected(),
      },
      row_below: {
        name: 'Insert row below',
        callback: () => insertRow(false),
        disabled: () => !isRangeSelected(),
      },
      remove_row: {
        name: 'Remove row(s)',
        callback: removeRow,
        disabled: () => !isRangeSelected(),
      },
      sp1: SEP,
      // Operasi kolom
      col_left: {
        name: 'Insert column left',
        callback: () => insertColumn(true),
        disabled: () => !isRangeSelected(),
      },
      col_right: {
        name: 'Insert column right',
        callback: () => insertColumn(false),
        disabled: () => !isRangeSelected(),
      },
      remove_col: {
        name: 'Remove column(s)',
        callback: removeColumn,
        disabled: () => !isRangeSelected(),
      },
      sp2: SEP,
      // Operasi clipboard
      copy: { name: 'Copy', disabled: () => !isRangeSelected() },
      cut: { name: 'Cut', disabled: () => !isRangeSelected() },
      sp3: SEP,
      // Perataan
      alignment: {
        name: 'Alignment',
        disabled: () => !isRangeSelected(),
        submenu: {
          items: [
            { key: 'alignment:left', name: 'Left', callback: () => applyAlignment('left') },
            { key: 'alignment:center', name: 'Center', callback: () => applyAlignment('center') },
            { key: 'alignment:right', name: 'Right', callback: () => applyAlignment('right') },
          ],
        },
      },
      sp4: SEP,
      // Hapus isi
      clear_contents: {
        name: 'Clear contents',
        callback: clearColumn,
        disabled: () => !isRangeSelected(),
      },
    },
  };

  // Simpan konfigurasi ke cache
  menuConfigCache.set(handlers, config);
  return config;
}
