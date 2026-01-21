'use client';

import React, { forwardRef } from 'react';
import type { HotTableProps, HotTableRef } from '@handsontable/react-wrapper';
import { HotTable } from '@handsontable/react-wrapper';
import 'handsontable/dist/handsontable.full.min.css';

export type HandsontableWrapperProps = Omit<HotTableProps, 'licenseKey'> & {
  licenseKey?: string;
};

// Pengaturan default Handsontable
const defaultProps: Partial<HandsontableWrapperProps> = {
  licenseKey: 'non-commercial-and-evaluation',
  rowHeaders: true,
  width: '100%',
  height: '100%',
  manualColumnResize: true, // Aktifkan resize manual
  autoColumnSize: false, // Diatur dinamis sesuai ukuran data
  manualRowResize: false,
  manualColumnMove: false,
  manualRowMove: false,
  dropdownMenu: false,
  filters: true,
  customBorders: true,
  copyPaste: true,
  minSpareRows: 0,
  minSpareCols: 0,
  allowInvalid: false,
  outsideClickDeselects: false,
  invalidCellClassName: 'htInvalid',
  preventOverflow: 'horizontal',
};

export const HandsontableWrapper = React.memo(
  forwardRef<HotTableRef, HandsontableWrapperProps>((props, ref) => (
    <HotTable ref={ref} {...defaultProps} {...props} />
  )),
);

HandsontableWrapper.displayName = 'HandsontableWrapper';

export default HandsontableWrapper;
