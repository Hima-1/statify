// src/lib/spssDateConverter.ts

// SPSS Epoch: October 14, 1582, 00:00:00 UTC
// We use Date.UTC to get timestamp in milliseconds since JavaScript epoch (Jan 1, 1970 UTC) consistently.
// Months in Date.UTC/Date object are 0-indexed (0=January, 9=October).
const SPSS_EPOCH_MILLIS = Date.UTC(1582, 9, 14, 0, 0, 0);

/**
 * Converts SPSS seconds (seconds since Oct 14, 1582 00:00:00 UTC)
 * to a date string in dd-mm-yyyy format.
 * Returns null if input results in an invalid date.
 *
 * @param spssSeconds - Number of seconds since SPSS epoch.
 * @returns Formatted date string or null.
 */
export function spssSecondsToDateString(spssSeconds: number): string | null {
    // Basic input validation
    if (typeof spssSeconds !== 'number' || !Number.isFinite(spssSeconds)) {
        return null;
    }

    // Calculate target timestamp in milliseconds since JavaScript epoch
    const targetMillis = SPSS_EPOCH_MILLIS + spssSeconds * 1000;

    // Create Date object from millisecond timestamp
    const date = new Date(targetMillis);

    // Check if the resulting date is valid
    if (isNaN(date.getTime())) {
        return null;
    }

    // Extract date components using UTC methods to match UTC epoch definition
    const day = date.getUTCDate();
    const month = date.getUTCMonth() + 1; // Month is 0-indexed, so add 1
    const year = date.getUTCFullYear();

    // Format components with leading zeros if needed
    const dayString = String(day).padStart(2, '0');
    const monthString = String(month).padStart(2, '0');

    return `${dayString}-${monthString}-${year}`;
}

/**
 * Converts date string format dd-mm-yyyy to SPSS seconds
 * (seconds since Oct 14, 1582 00:00:00 UTC).
 * Returns null if input string is invalid or represents an invalid date.
 *
 * @param dateString - Date string in dd-mm-yyyy format.
 * @returns Number of SPSS seconds or null.
 */
export function dateStringToSpssSeconds(dateString: string): number | null {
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

    // Calculate target timestamp in milliseconds since JavaScript epoch (use UTC)
    // Month needs to be 0-indexed for Date.UTC
    const targetMillis = Date.UTC(year, month - 1, day, 0, 0, 0);

    // Check if Date.UTC produces a valid timestamp (handles dates like Feb 30)
    // Re-validate components because Date.UTC can 'overflow' (e.g., month 13 becomes next year)
    const validationDate = new Date(targetMillis);
    if (
        isNaN(targetMillis) ||
        validationDate.getUTCFullYear() !== year ||
        validationDate.getUTCMonth() !== month - 1 ||
        validationDate.getUTCDate() !== day
    ) {
        return null; // Invalid date components or parsing issue
    }

    // Ensure SPSS epoch is valid (should always be valid)
    if (isNaN(SPSS_EPOCH_MILLIS)) {
        // Should never happen in modern JS environments
        throw new Error("SPSS Epoch calculation resulted in NaN.");
    }

    // Calculate difference in milliseconds
    const diffMillis = targetMillis - SPSS_EPOCH_MILLIS;

    // Convert difference to seconds. Use Math.round for precision.
    const spssSeconds = Math.round(diffMillis / 1000);

    // You can add a check if date is before epoch if needed
    // if (spssSeconds < 0) return null;

    return spssSeconds;
}