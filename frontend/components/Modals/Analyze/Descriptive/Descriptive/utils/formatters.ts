import type { DescriptiveResult, DescriptiveStatisticsOptions, DisplayOrderType, TableColumnHeader, TableRow } from '../types';
import { spssDateTypes } from '@/types/Variable';
import { spssSecondsToDateString } from '@/lib/spssDateConverter';

// Konstanta untuk precision yang konsisten
const STATS_DECIMAL_PLACES = 2;

export interface DescriptiveTable {
  title: string;
  columnHeaders: TableColumnHeader[];
  rows: TableRow[];
}

/**
 * Formats the raw statistics data into a table structure for display.
 * @param results - Array of analysis results from the worker.
 * @returns A formatted table object for descriptive statistics.
 */
export const formatDescriptiveTable = (
  results: DescriptiveResult[],
  displayStatistics: DescriptiveStatisticsOptions
): any => {
  if (!results || results.length === 0) return null;

  // Helpers
  const isDateVar = (v: any) => !!v?.type && spssDateTypes.has(v.type);
  const getEffectiveMeasure = (v: any): 'nominal' | 'ordinal' | 'scale' => {
    const m = v?.measure ?? 'unknown';
    if (m !== 'unknown') return m;
    if (isDateVar(v)) return 'scale';
    // Treat numeric-like as scale, string as nominal
    const t = v?.type;
    if (t === 'STRING') return 'nominal';
    return 'scale';
  };

  const meta = results.map(r => ({
    isDate: isDateVar(r.variable),
    measure: getEffectiveMeasure(r.variable),
  }));
  const hasNominal = meta.some(m => m.measure === 'nominal');
  const hasOrdinal = meta.some(m => m.measure === 'ordinal');
  const hasDate = meta.some(m => m.isDate);
  const hasScaleNonDate = meta.some(m => m.measure === 'scale' && !m.isDate);

  // Build column headers (union across selected variables, measurement-aware)
  const columnHeaders: TableColumnHeader[] = [{ header: "", key: "" }];
  const addSingleStatHeader = (label: string, key: string) => {
    columnHeaders.push({ header: label, children: [{ header: "Statistic", key }] });
  };
  const addNHeader = () => {
    columnHeaders.push({
      header: 'N',
      children: [
        { header: 'Valid', key: 'N_Valid' },
        { header: 'Missing', key: 'N_Missing' },
      ],
    });
  };

  // Always include N (Valid/Missing)
  addNHeader();

  // Mode (only when nominal/ordinal are present)
  if (hasNominal || hasOrdinal) {
    addSingleStatHeader('Mode', 'Mode_Statistic');
  }

  // Range/Min/Max
  if (displayStatistics.range && (hasScaleNonDate || hasDate)) addSingleStatHeader('Range', 'Range_Statistic');
  if (displayStatistics.minimum && (hasScaleNonDate || hasDate)) addSingleStatHeader('Minimum', 'Minimum_Statistic');
  if (displayStatistics.maximum && (hasScaleNonDate || hasDate)) addSingleStatHeader('Maximum', 'Maximum_Statistic');

  // Median (for ordinal always; for scale/date when enabled)
  const includeMedian = hasOrdinal || (displayStatistics.median && (hasScaleNonDate || hasDate));
  if (includeMedian) addSingleStatHeader('Median', 'Median_Statistic');

  // Quartiles and IQR (ordinal always; scale/date when median enabled)
  const includeP25 = hasOrdinal || (displayStatistics.median && (hasScaleNonDate || hasDate));
  const includeP75 = includeP25;
  const includeIQR = includeP25;
  if (includeP25) addSingleStatHeader('25th Percentile', 'P25_Statistic');
  if (includeP75) addSingleStatHeader('75th Percentile', 'P75_Statistic');
  if (includeIQR) addSingleStatHeader('IQR', 'IQR_Statistic');

  // Numeric-only stats (only when there is at least one non-date scale variable)
  if (hasScaleNonDate) {
    if (displayStatistics.sum) addSingleStatHeader('Sum', 'Sum_Statistic');
    if (displayStatistics.mean) {
      const meanChildren: TableColumnHeader[] = [{ header: 'Statistic', key: 'Mean_Statistic' }];
      if (displayStatistics.standardError) meanChildren.push({ header: 'Std. Error', key: 'Mean_StdError' });
      columnHeaders.push({ header: 'Mean', children: meanChildren });
    }
    if (displayStatistics.stdDev) addSingleStatHeader('Std. Deviation', 'StdDeviation_Statistic');
    if (displayStatistics.variance) addSingleStatHeader('Variance', 'Variance_Statistic');
    if (displayStatistics.skewness) {
      const skewChildren: TableColumnHeader[] = [{ header: 'Statistic', key: 'Skewness_Statistic' }];
      skewChildren.push({ header: 'Std. Error', key: 'Skewness_StdError' });
      columnHeaders.push({ header: 'Skewness', children: skewChildren });
    }
    if (displayStatistics.kurtosis) {
      const kurtChildren: TableColumnHeader[] = [{ header: 'Statistic', key: 'Kurtosis_Statistic' }];
      kurtChildren.push({ header: 'Std. Error', key: 'Kurtosis_StdError' });
      columnHeaders.push({ header: 'Kurtosis', children: kurtChildren });
    }
  }

  // Build rows per variable
  let validNListwise = Infinity;
  const rows: TableRow[] = results
    .filter(result => result.stats)
    .map(result => {
      const stats = result.stats!;
      if (stats.N < validNListwise) validNListwise = stats.N;

      const isDateType = isDateVar(result.variable);
      const measure = getEffectiveMeasure(result.variable);

      const row: TableRow = {
        rowHeader: [result.variable.label || result.variable.name],
      };

      const round = (v?: number | null, dp: number = STATS_DECIMAL_PLACES) => (v == null ? v : parseFloat((v as number).toFixed(dp)));
      const asDate = (v?: number | null) => (v == null ? v : spssSecondsToDateString(v));

      // N: Valid and Missing
      row.N_Valid = (stats as any).Valid ?? null;
      row.N_Missing = (stats as any).Missing ?? null;

      // Mode (only for nominal/ordinal variables)
      if ((hasNominal || hasOrdinal) && (measure === 'nominal' || measure === 'ordinal')) {
        const modeVal: any = (stats as any).Mode;
        if (Array.isArray(modeVal) && modeVal.length > 0) {
          const first = modeVal[0];
          row.Mode_Statistic = isDateType
            ? (typeof first === 'number' ? asDate(first) : String(first))
            : (typeof first === 'number' ? round(first) : String(first));
        } else if (modeVal != null) {
          row.Mode_Statistic = typeof modeVal === 'number' ? round(modeVal) : String(modeVal);
        }
      }

      // Range
      if (displayStatistics.range && (measure === 'scale' || isDateType)) {
        if (isDateType) {
          const secs = (stats as any).Range as number | null | undefined;
          if (typeof secs === 'number' && isFinite(secs)) {
            const days = Math.round(secs / 86400);
            row.Range_Statistic = `${days} days`;
          } else if (secs != null) {
            row.Range_Statistic = `${secs} days`;
          } else {
            row.Range_Statistic = secs as any;
          }
        } else {
          row.Range_Statistic = round((stats as any).Range) as any;
        }
      }

      // Minimum / Maximum
      if (displayStatistics.minimum && (measure === 'scale' || isDateType)) {
        row.Minimum_Statistic = isDateType ? (asDate((stats as any).Minimum) as any) : (round((stats as any).Minimum) as any);
      }
      if (displayStatistics.maximum && (measure === 'scale' || isDateType)) {
        row.Maximum_Statistic = isDateType ? (asDate((stats as any).Maximum) as any) : (round((stats as any).Maximum) as any);
      }

      // Median, Quartiles, IQR
      const showMedianForVar = measure === 'ordinal' || (displayStatistics.median && (isDateType || (measure === 'scale' && !isDateType)));
      const showPForVar = (measure === 'ordinal') || (displayStatistics.median && (isDateType || (measure === 'scale' && !isDateType)));
      if (includeMedian && showMedianForVar) {
        const dp = measure === 'ordinal' && !isDateType ? 0 : STATS_DECIMAL_PLACES;
        row.Median_Statistic = isDateType ? (asDate((stats as any).Median) as any) : (round((stats as any).Median, dp) as any);
      }
      if (includeP25 && showPForVar) {
        const p25 = (stats as any)['25th Percentile'];
        if (isDateType) {
          row.P25_Statistic = asDate(p25) as any;
        } else {
          const dp = measure === 'ordinal' ? 0 : STATS_DECIMAL_PLACES;
          row.P25_Statistic = round(p25, dp) as any;
        }
      }
      if (includeP75 && showPForVar) {
        const p75 = (stats as any)['75th Percentile'];
        if (isDateType) {
          row.P75_Statistic = asDate(p75) as any;
        } else {
          const dp = measure === 'ordinal' ? 0 : STATS_DECIMAL_PLACES;
          row.P75_Statistic = round(p75, dp) as any;
        }
      }
      if (includeIQR && showPForVar) {
        const iqr = (stats as any).IQR as number | null | undefined;
        if (isDateType) {
          if (typeof iqr === 'number' && isFinite(iqr)) {
            const days = Math.round(iqr / 86400);
            row.IQR_Statistic = `${days} days`;
          } else if (iqr != null) {
            row.IQR_Statistic = `${iqr} days`;
          } else {
            row.IQR_Statistic = iqr as any;
          }
        } else {
          const dp = measure === 'ordinal' ? 0 : STATS_DECIMAL_PLACES;
          row.IQR_Statistic = round(iqr as any, dp) as any;
        }
      }

      // Numeric-only stats for scale non-date
      if (measure === 'scale' && !isDateType) {
        if (displayStatistics.sum) row.Sum_Statistic = round((stats as any).Sum) as any;
        if (displayStatistics.mean) row.Mean_Statistic = round((stats as any).Mean) as any;
        if (displayStatistics.standardError && (stats as any).SEMean != null) row.Mean_StdError = round((stats as any).SEMean) as any;
        if (displayStatistics.stdDev) row.StdDeviation_Statistic = round((stats as any).StdDev) as any;
        if (displayStatistics.variance) row.Variance_Statistic = round((stats as any).Variance) as any;
        if (displayStatistics.skewness) {
          row.Skewness_Statistic = round((stats as any).Skewness) as any;
          row.Skewness_StdError = round((stats as any).SESkewness) as any;
        }
        if (displayStatistics.kurtosis) {
          row.Kurtosis_Statistic = round((stats as any).Kurtosis) as any;
          row.Kurtosis_StdError = round((stats as any).SEKurtosis) as any;
        }
      }

      return row;
    });

  if (results.length > 0) {
    rows.push({
      rowHeader: ["Valid N (listwise)"],
      N_Valid: validNListwise === Infinity ? 0 : validNListwise,
    });
  }

  return {
    tables: [{
      title: "Descriptive Statistics",
      columnHeaders,
      rows,
    }]
  };
};

/**
 * Memformat data statistik mentah menjadi struktur tabel untuk UI (versi final yang disederhanakan)
 */
export function formatDescriptiveTableOld(
  data: DescriptiveResult[],
  displayStatistics: DescriptiveStatisticsOptions,
  displayOrder: DisplayOrderType = 'variableList'
): DescriptiveTable {
  
  // ------------------------------------------------------------------
  // 1. Build Multi-level Column Headers (SPSS-style)
  // ------------------------------------------------------------------
  const columnHeaders: TableColumnHeader[] = [{ header: "" }];
  // Hanya tampilkan statistik numerik murni jika ada setidaknya 1 variabel numerik non-date
  const hasNumericNonDate = data.some(({ variable }) => {
    const t = variable.type as any;
    if (!t) return true; // asumsi numerik jika tidak diketahui
    if (spssDateTypes.has(t)) return false;
    return t !== 'STRING';
  });

  const addSingleStatHeader = (label: string, key: string) => {
    columnHeaders.push({ header: label, children: [{ header: "Statistic", key }] });
  };

  // Always include N and Missing
  addSingleStatHeader("N", "N");
  addSingleStatHeader("Missing", "Missing");
  addSingleStatHeader("Valid", "Valid");

  // Detect stats that depend on measurement (Mode, Percentiles)
  // Tampilkan kolom Mode bila ada variabel yang menyediakannya (termasuk DATE)
  const includeMode = data.some(({ stats }) => !!(stats && (stats as any).Mode !== undefined));
  // Tampilkan kolom persentil jika ada setidaknya satu variabel yang menyediakannya
  const includePercentiles = data.some(({ stats }) =>
    !!(stats && (((stats as any)["25th Percentile"]) !== undefined || ((stats as any)["75th Percentile"]) !== undefined))
  );
  if (includeMode) addSingleStatHeader("Mode", "Mode");

  // Range ditampilkan untuk variabel numerik maupun tanggal
  const hasRangeEligible = data.some(({ variable }) => {
    const t = variable.type as any;
    if (!t) return true; // asumsi numerik jika tidak diketahui
    if (spssDateTypes.has(t)) return true; // DATE eligible
    return t !== 'STRING';
  });
  if (displayStatistics.range && hasRangeEligible) addSingleStatHeader("Range", "Range");
  if (displayStatistics.minimum) addSingleStatHeader("Minimum", "Minimum");
  if (displayStatistics.maximum) addSingleStatHeader("Maximum", "Maximum");
  if (displayStatistics.median) addSingleStatHeader("Median", "Median");
  if (displayStatistics.sum && hasNumericNonDate) addSingleStatHeader("Sum", "Sum");

  // Mean (Statistic + Std. Error when requested)
  if (displayStatistics.mean && hasNumericNonDate) {
    const meanChildren: TableColumnHeader[] = [{ header: "Statistic", key: "Mean" }];
    if (displayStatistics.standardError) {
      meanChildren.push({ header: "Std. Error", key: "SEMean" });
    }
    columnHeaders.push({ header: "Mean", children: meanChildren });
  }

  if (displayStatistics.stdDev && hasNumericNonDate) addSingleStatHeader("Std. Deviation", "StdDev");
  if (displayStatistics.variance && hasNumericNonDate) addSingleStatHeader("Variance", "Variance");

  // Skewness & Kurtosis (each may include Std. Error)
  if (displayStatistics.skewness && hasNumericNonDate) {
    const skewChildren: TableColumnHeader[] = [{ header: "Statistic", key: "Skewness" }];
    if (displayStatistics.skewness) {
      skewChildren.push({ header: "Std. Error", key: "SESkewness" });
    }
    columnHeaders.push({ header: "Skewness", children: skewChildren });
  }

  if (displayStatistics.kurtosis && hasNumericNonDate) {
    const kurtChildren: TableColumnHeader[] = [{ header: "Statistic", key: "Kurtosis" }];
    if (displayStatistics.kurtosis) {
      kurtChildren.push({ header: "Std. Error", key: "SEKurtosis" });
    }
    columnHeaders.push({ header: "Kurtosis", children: kurtChildren });
  }

  if (includePercentiles) {
    addSingleStatHeader("25th Percentile", "25th Percentile");
    addSingleStatHeader("75th Percentile", "75th Percentile");
  }

  // ------------------------------------------------------------------
  // 2. Sort data based on display order
  // ------------------------------------------------------------------
  const sortedStats = [...data].sort((a, b) => {
    switch (displayOrder) {
      case 'alphabetic':
        return (a.variable.label || a.variable.name).localeCompare(b.variable.label || b.variable.name);
      case 'mean':
        return (a.stats?.Mean || 0) - (b.stats?.Mean || 0);
      case 'descendingMeans':
        return (b.stats?.Mean || 0) - (a.stats?.Mean || 0);
      default: // 'variableList' - maintain original order
        return 0;
    }
  });

  // ------------------------------------------------------------------
  // 3. Buat Baris Tabel
  // ------------------------------------------------------------------
  const rows: TableRow[] = sortedStats.map(({ variable, stats }) => {
    let headerText = variable.label || variable.name;
    if (headerText.length > 50) { // Truncate long labels
        headerText = `${headerText.substring(0, 47)  }...`;
    }
    const row: TableRow = { rowHeader: [headerText] };
    const isDateType = variable.type ? spssDateTypes.has(variable.type) : false;
    const isOrdinalMeasure = variable && (variable as any).measure === 'ordinal';
    const decimals = STATS_DECIMAL_PLACES; // Use consistent decimal places

    // Fungsi helper untuk memformat nilai
    const format = (value: number | null | undefined, formatAs: 'date' | 'number', roundToInteger: boolean = false) => {
      if (value === null || value === undefined) return value;
      if (isDateType && formatAs === 'date') return spssSecondsToDateString(value);
      if (typeof value === 'number') {
        const dp = roundToInteger ? 0 : decimals;
        // Use toFixed for rounding and convert back to number to remove trailing zeros
        return parseFloat(value.toFixed(dp));
      }
      return value;
    };

    row.N = stats.N;
    row.Missing = stats.Missing;
    if ((stats as any).Valid !== undefined) row.Valid = (stats as any).Valid;
    if (includeMode) {
      const modes: any = (stats as any).Mode;
      if (Array.isArray(modes) && modes.length > 0) {
        const first = modes[0]; // modes already sorted ascending in worker
        const multiple = modes.length > 1;
        let firstStr = '';
        if (isDateType) {
          firstStr = typeof first === 'number' ? (spssSecondsToDateString(first) ?? '') : String(first);
        } else {
          firstStr = typeof first === 'number' ? first.toFixed(STATS_DECIMAL_PLACES) : String(first);
        }
        row.Mode = firstStr + (multiple ? '<sup>a</sup>' : '');
      }
    }
    
    // Tetapkan setiap stat secara eksplisit untuk keamanan tipe
    // Catatan: Untuk variabel tanggal, statistik numerik murni selain Range
    // (Sum, Mean, S.E. Mean, StdDev, Variance, Skewness, Kurtosis)
    // disembunyikan. Range ditampilkan dalam satuan hari, sedangkan Min/Max,
    // Median, dan Persentil diformat sebagai tanggal.
    if (displayStatistics.range) {
      if (isDateType) {
        const secs = (stats as any).Range;
        if (typeof secs === 'number' && isFinite(secs)) {
          const days = Math.round(secs / 86400);
          row.Range = `${days} days`;
        } else if (secs != null) {
          row.Range = `${secs} days`;
        } else {
          row.Range = secs;
        }
      } else {
        row.Range = format(stats.Range, 'number');
      }
    }
    if (displayStatistics.minimum) row.Minimum = format(stats.Minimum, 'date');
    if (displayStatistics.maximum) row.Maximum = format(stats.Maximum, 'date');
    if (displayStatistics.sum && !isDateType) row.Sum = format(stats.Sum, 'number');
    if (displayStatistics.mean && !isDateType) row.Mean = format(stats.Mean, 'number');
    if (displayStatistics.standardError && !isDateType) row.SEMean = format(stats.SEMean, 'number');
    if (displayStatistics.median) {
      const roundInt = isOrdinalMeasure && !isDateType;
      row.Median = format(stats.Median, 'date', roundInt);
    }
    if (displayStatistics.stdDev && !isDateType) row.StdDev = format(stats.StdDev, 'number');
    if (displayStatistics.variance && !isDateType) row.Variance = format(stats.Variance, 'number');
    if (displayStatistics.skewness && !isDateType) {
      row.Skewness = format(stats.Skewness, 'number');
      row.SESkewness = format(stats.SESkewness, 'number');
    }
    if (displayStatistics.kurtosis && !isDateType) {
      row.Kurtosis = format(stats.Kurtosis, 'number');
      row.SEKurtosis = format(stats.SEKurtosis, 'number');
    }
    if (includePercentiles) {
      const roundInt = isOrdinalMeasure && !isDateType;
      row["25th Percentile"] = format((stats as any)["25th Percentile"], 'date', roundInt);
      row["75th Percentile"] = format((stats as any)["75th Percentile"], 'date', roundInt);
    }
    
    return row;
  });

  // Add footnote when any variable has multiple modes
  const hasMultipleModes = includeMode && sortedStats.some(({ stats }) => {
    const m: any = (stats as any)?.Mode;
    return Array.isArray(m) && m.length > 1;
  });

  return {
    title: "Descriptive Statistics",
    columnHeaders,
    rows,
    ...(hasMultipleModes && { footer: '<sup>a</sup>. Multiple modes exist. The smallest value is shown.' }),
  };
}