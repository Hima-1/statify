import type Handsontable from 'handsontable';
import { textRenderer, numericRenderer } from 'handsontable/renderers';
import type { Variable } from '@/types/Variable';
import { DEFAULT_COLUMN_WIDTH } from '../constants';

/**
 * Renderer teks dengan penanganan overflow (tanpa pemutusan kata) yang lebih baik.
 */
const enhancedTextRenderer = (
  instance: Handsontable,
  td: HTMLTableCellElement,
  row: number,
  col: number,
  prop: string | number,
  value: unknown,
  cellProperties: Handsontable.CellProperties,
) => {
  // Jalankan renderer teks dasar terlebih dahulu
  textRenderer(instance, td, row, col, prop, value, cellProperties);

  // Terapkan CSS untuk mencegah kata terpotong dan atur overflow
  td.style.whiteSpace = 'nowrap';
  td.style.overflow = 'hidden';
  td.style.textOverflow = 'ellipsis';
  td.style.wordBreak = 'keep-all';
  td.style.wordWrap = 'normal';
  td.style.hyphens = 'none';
  td.style.overflowWrap = 'normal';
  td.style.lineHeight = '1.2';
  td.style.maxWidth = '100%';

  // Tambahkan atribut title agar teks penuh tampak saat hover
  if (value && String(value).length > 0) {
    td.title = String(value);
  }
};

const nullSafeRenderer =
  (
    renderer: (
      instance: Handsontable,
      td: HTMLTableCellElement,
      row: number,
      col: number,
      prop: string | number,
      value: unknown,
      cellProperties: Handsontable.CellProperties,
    ) => void,
  ) =>
  (
    instance: Handsontable,
    td: HTMLTableCellElement,
    row: number,
    col: number,
    prop: string | number,
    value: unknown,
    cellProperties: Handsontable.CellProperties,
  ) => {
    if (value === null || value === undefined) {
      enhancedTextRenderer(instance, td, row, col, prop, '', cellProperties);
    } else {
      renderer(instance, td, row, col, prop, value, cellProperties);

      // Terapkan CSS overflow yang sama ke semua sel yang dirender
      td.style.whiteSpace = 'nowrap';
      td.style.overflow = 'hidden';
      td.style.textOverflow = 'ellipsis';
      td.style.wordBreak = 'keep-all';
      td.style.wordWrap = 'normal';
      td.style.hyphens = 'none';
      td.style.overflowWrap = 'normal';
      td.style.lineHeight = '1.2';
      td.style.maxWidth = '100%';

      // Tambahkan atribut title agar teks penuh tampak saat hover
      if (value && String(value).length > 0) {
        td.title = String(value);
      }
    }
  };

// Util untuk konfigurasi default kolom cadangan
export const getDefaultSpareColumnConfig = (): Handsontable.ColumnSettings => ({
  type: 'text',
  width: DEFAULT_COLUMN_WIDTH,
  className: 'htDimmed',
  readOnly: false, // Tetap bisa diketik
});

/**
 * Buat validator kustom untuk kolom dengan value labels (perilaku hibrida):
 * - Menerima input numerik valid.
 * - Menerima label yang terdaftar (case-insensitive).
 * - Menolak string lain (hindari teks acak).
 * @param variable Variabel berisi daftar label.
 * @returns Fungsi validator Handsontable.
 */
const createHybridAutocompleteValidator = (variable: Variable) => {
  // Buat map label untuk lookup O(1) dan case-insensitive
  const labelMap = new Map(
    variable.values?.map((v) => [v.label.toLowerCase(), v.value]) || []
  );

  return function (value: unknown, callback: (isValid: boolean) => void) {
    // Izinkan nilai kosong
    if (value === null || value === undefined || value === '') {
      return callback(true);
    }

    const sValue = String(value).trim();
    
    // Jika string kosong setelah trim, anggap valid
    if (sValue === '') {
      return callback(true);
    }

    // 1) Cocok dengan label (case-insensitive)?
    if (labelMap.has(sValue.toLowerCase())) {
      return callback(true);
    }

    // 2) Apakah numerik valid?
    const numValue = Number(sValue);
    if (!isNaN(numValue) && isFinite(numValue)) {
      return callback(true);
    }

    // 3) Periksa apakah value sudah berupa angka dari value labels
    if (variable.values?.some((v) => v.value === sValue || v.value === numValue)) {
      return callback(true);
    }

    // Jika tidak memenuhi kriteria manapun, invalid
    callback(false);
  };
};

export const getColumnConfig = (
  variable: Variable | undefined,
  viewMode: 'numeric' | 'label' = 'numeric',
): Handsontable.ColumnSettings => {
  if (!variable?.type) {
    return {
      type: 'text',
      width: variable?.columns ?? DEFAULT_COLUMN_WIDTH,
    };
  }

  const { type } = variable;
  const config: Handsontable.ColumnSettings = {};

  // Buat peta nilai untuk lookup O(1) (ganti find())
  const valueMap = variable.values ? new Map(variable.values.map((v) => [v.value, v])) : null;

  // Cegah string kosong dianggap 0 saat mencari label
  const mapValueToLabel = (rawValue: unknown) => {
    // Jangan cari label untuk sel benar-benar kosong
    if (rawValue === '' || rawValue === null || rawValue === undefined) {
      return undefined;
    }
    // Gunakan Map untuk lookup O(1) setelah penyempitan tipe
    if (typeof rawValue === 'number' || typeof rawValue === 'string') {
      return valueMap?.get(rawValue);
    }
    return undefined;
  };

  const valueLabelRenderer = (
    baseRenderer: (
      instance: Handsontable,
      td: HTMLTableCellElement,
      row: number,
      col: number,
      prop: number | string,
      value: unknown,
      cellProperties: Handsontable.CellProperties,
    ) => void,
  ) =>
    nullSafeRenderer(
      (
        hotInstance: Handsontable,
        td: HTMLTableCellElement,
        row: number,
        col: number,
        prop: number | string,
        value: unknown,
        cellProperties: Handsontable.CellProperties,
      ) => {
        let displayValue: unknown = value;
        if (viewMode === 'label' && variable.values && variable.values.length > 0) {
          const foundLabel = mapValueToLabel(value);
          if (foundLabel) {
            displayValue = foundLabel.label;
          }
        }
        baseRenderer(hotInstance, td, row, col, prop, displayValue, cellProperties);
      },
    );

  if (viewMode === 'label' && variable.values && variable.values.length > 0) {
    config.type = 'autocomplete';
    config.source = variable.values.map((v) => v.label);
    config.strict = true; // Konsisten dengan allowInvalid=false
    config.allowInvalid = false; // Larang nilai invalid sepenuhnya
    config.trimDropdown = false; // Hindari filtering otomatis
    config.validator = createHybridAutocompleteValidator(variable);
    config.renderer = valueLabelRenderer(enhancedTextRenderer);
  } else {
    switch (type) {
      case 'NUMERIC':
        config.type = 'numeric';
        config.renderer = valueLabelRenderer(numericRenderer);
        config.numericFormat = {
          pattern: `0.${'0'.repeat(variable.decimals ?? 0)}`,
          culture: 'en-US',
        };
        config.allowInvalid = false;
        config.validator = (value: unknown, callback: (valid: boolean) => void) => {
          const valid =
            value === '' ||
            value === null ||
            (typeof value === 'number' && !isNaN(value)) ||
            (typeof value === 'string' && value.trim() !== '' && !isNaN(Number(value)));
          callback(valid);
        };
        break;
      case 'DOT':
        config.numericFormat = { pattern: '0.[00]' };
        break;
      case 'DATE':
        config.type = 'date';
        config.dateFormat = 'DD-MM-YYYY';
        config.correctFormat = true;
        break;
      case 'STRING':
      default:
        config.type = 'text';
        config.renderer = valueLabelRenderer(enhancedTextRenderer);
        break;
    }
  }

  if (variable.align) {
    config.className = `ht${variable.align.charAt(0).toUpperCase() + variable.align.slice(1)}`;
  }

  // Set lebar kolom dari konfigurasi variabel
  config.width = variable.columns ?? DEFAULT_COLUMN_WIDTH;

  return config;
};

export const areValuesEqual = (val1: unknown, val2: unknown): boolean => {
  if (val1 === '' || val1 === null || val1 === undefined) {
    return val2 === '' || val2 === null || val2 === undefined;
  }
  return val1 === val2;
};
