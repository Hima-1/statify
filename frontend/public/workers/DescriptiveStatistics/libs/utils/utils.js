

function checkIsMissing(value, missingValuesDef, isNumeric) {
    if (value === null || value === undefined || (isNumeric && isNaN(value))) {
        return true;
    }
    if (!missingValuesDef) return false;

    if (missingValuesDef.type === 'none') {
        return false;
    }
    if (missingValuesDef.type === 'discrete') {
        return (missingValuesDef.values || []).some(missingVal => 
            String(missingVal) === String(value)
        );
    }
    if (missingValuesDef.type === 'range') {
        const numericValue = Number(value);
        if (isNaN(numericValue)) return false; 
        const { low, high } = missingValuesDef;
        return numericValue >= low && numericValue <= high;
    }
    if (missingValuesDef.type === 'range_discrete') {
        const numericValue = Number(value);
        if (isNaN(numericValue)) {
            return (missingValuesDef.values || []).some(missingVal => 
                String(missingVal) === String(value)
            );
        }
        if ((missingValuesDef.values || []).includes(numericValue)) {
            return true;
        }
        const { low, high } = missingValuesDef;
        return numericValue >= low && numericValue <= high;
    }
    return false;
}

function isNumeric(value) {
    if (value === null || value === undefined || value === '') return false;
    
    // If value is date string dd-mm-yyyy, convert to SPSS seconds
    if (typeof value === 'string' && isDateString(value)) {
        const spssSeconds = dateStringToSpssSeconds(value);
        return spssSeconds !== null;
    }
    
    return !isNaN(parseFloat(value)) && isFinite(value);
}

// Function to convert date string dd-mm-yyyy to SPSS seconds
function dateStringToSpssSeconds(dateString) {
    if (typeof dateString !== 'string') {
        return null;
    }

    const parts = dateString.split('-');
    if (parts.length !== 3) {
        return null; // Invalid format
    }

    const day = parseInt(parts[0], 10);
    const month = parseInt(parts[1], 10);
    const year = parseInt(parts[2], 10);

    // Basic parsing result validation
    if (isNaN(day) || isNaN(month) || isNaN(year) || month < 1 || month > 12 || day < 1 || day > 31) {
        return null;
    }

    // SPSS Epoch: October 14, 1582, 00:00:00 UTC
    const SPSS_EPOCH_MILLIS = Date.UTC(1582, 9, 14, 0, 0, 0);
    
    // Calculate target timestamp in milliseconds since JavaScript epoch (use UTC)
    const targetMillis = Date.UTC(year, month - 1, day, 0, 0, 0);

    // Check if Date.UTC yields valid timestamp
    const validationDate = new Date(targetMillis);
    if (
        isNaN(targetMillis) ||
        validationDate.getUTCFullYear() !== year ||
        validationDate.getUTCMonth() !== month - 1 ||
        validationDate.getUTCDate() !== day
    ) {
        return null; // Invalid date component
    }

    // Calculate difference in milliseconds
    const diffMillis = targetMillis - SPSS_EPOCH_MILLIS;

    // Convert difference to seconds
    const spssSeconds = Math.round(diffMillis / 1000);

    return spssSeconds;
}

// Function to convert SPSS seconds back to date string dd-mm-yyyy
function spssSecondsToDateString(spssSeconds) {
    if (typeof spssSeconds !== 'number' || !Number.isFinite(spssSeconds)) {
        return null;
    }

    // SPSS Epoch: October 14, 1582, 00:00:00 UTC
    const SPSS_EPOCH_MILLIS = Date.UTC(1582, 9, 14, 0, 0, 0);
    
    // Calculate target timestamp in milliseconds since JavaScript epoch
    const targetMillis = SPSS_EPOCH_MILLIS + spssSeconds * 1000;

    // Create Date object from millisecond timestamp
    const date = new Date(targetMillis);

    // Check if the resulting date is valid
    if (isNaN(date.getTime())) {
        return null;
    }

    // Extract date components using UTC methods
    const day = date.getUTCDate();
    const month = date.getUTCMonth() + 1; // Month is 0-indexed, so add 1
    const year = date.getUTCFullYear();

    // Format components with leading zeros if needed
    const dayString = String(day).padStart(2, '0');
    const monthString = String(month).padStart(2, '0');

    return `${dayString}-${monthString}-${year}`;
}

// Function to check if string is date format dd-mm-yyyy
function isDateString(value) {
    if (typeof value !== 'string') return false;
    
    // Check format dd-mm-yyyy with regex
    const datePattern = /^\d{1,2}-\d{1,2}-\d{4}$/;
    if (!datePattern.test(value)) return false;
    
    // Try conversion to ensure date is valid
    return dateStringToSpssSeconds(value) !== null;
}

function toSPSSFixed(num, decimals) {
    if (typeof num !== 'number' || typeof decimals !== 'number') {
        return num; 
    }
    const shifter = Math.pow(10, decimals);
    const shiftedNum = num * shifter;
    const roundedShiftedNum = Math.round(shiftedNum);
    
    
    if (Math.abs(shiftedNum - roundedShiftedNum) === 0.5) {
        
        // This effectively rounds to nearest even number
        if (roundedShiftedNum % 2 !== 0) {
            return (roundedShiftedNum - 1) / shifter;
        }
    }
    
    return roundedShiftedNum / shifter;
}


function roundToDecimals(number, decimals) {
    if (typeof number !== 'number' || isNaN(number) || !isFinite(number)) return number;
    return parseFloat(number.toFixed(decimals));
}



function mapValueLabel(variable, value) {
    if (variable && Array.isArray(variable.values)) {
        const match = variable.values.find(vl => String(vl.value) === String(value));
        if (match && match.label) return match.label;
    }
    return String(value);
}


function applyValueLabels(frequencyTable, variable) {
    if (!frequencyTable || !variable) return frequencyTable;
    // Support both array of rows and { rows, ... } object shapes
    const inputRows = Array.isArray(frequencyTable)
        ? frequencyTable
        : Array.isArray(frequencyTable.rows)
            ? frequencyTable.rows
            : [];

    const rows = inputRows.map(row => {
        // Prefer existing label; fall back to row.value when label is absent
        const raw = (row && row.label != null && row.label !== '')
            ? row.label
            : (row && row.value != null ? row.value : '');
        return {
            ...row,
            label: mapValueLabel(variable, raw)
        };
    });

    // If the input was an array, return an array to preserve shape
    if (Array.isArray(frequencyTable)) return rows;

    // Otherwise, return an object with updated rows
    return { ...frequencyTable, rows };
}

function roundDeep(value, decimals) {
  if (typeof value === 'number') {
    return roundToDecimals(value, decimals);
  }
  if (Array.isArray(value)) {
    return value.map(v => roundDeep(v, decimals));
  }
  if (value && typeof value === 'object') {
    const result = {};
    for (const key in value) {
      result[key] = roundDeep(value[key], decimals);
    }
    return result;
  }
  return value;
}

function roundStatsObject(obj, decimals) {
  const rounded = {};
  for (const key in obj) {
    const val = obj[key];
    if (['N', 'Valid', 'Missing'].includes(key)) {
      rounded[key] = val;
    } else if (typeof val === 'number') {
      rounded[key] = roundToDecimals(val, decimals);
    } else if (Array.isArray(val)) {
      rounded[key] = val.map(v => (typeof v === 'number' ? roundToDecimals(v, decimals) : v));
    } else if (val && typeof val === 'object') {
      const inner = {};
      for (const k in val) {
        inner[k] = typeof val[k] === 'number' ? roundToDecimals(val[k], decimals) : val[k];
      }
      rounded[key] = inner;
    } else {
      rounded[key] = val;
    }
  }
  return rounded;
}

if (typeof module !== 'undefined' && typeof module.exports !== 'undefined') {
  module.exports = { isNumeric, checkIsMissing, mapValueLabel, applyValueLabels, toSPSSFixed, dateStringToSpssSeconds, spssSecondsToDateString, isDateString };
}
if (typeof globalThis !== 'undefined') {
  globalThis.isNumeric = isNumeric;
  globalThis.checkIsMissing = checkIsMissing;
  globalThis.roundToDecimals = roundToDecimals;
  globalThis.mapValueLabel = mapValueLabel;
  globalThis.applyValueLabels = applyValueLabels;
  globalThis.toSPSSFixed = toSPSSFixed;
  
  globalThis.dateStringToSpssSeconds = dateStringToSpssSeconds;
  globalThis.spssSecondsToDateString = spssSecondsToDateString;
  globalThis.isDateString = isDateString;
  globalThis.roundStatsObject = roundStatsObject;
  globalThis.roundDeep = roundDeep;
}