/*
 * External module declarations
 * - 'sav-reader': reads .sav files from buffer
 * - 'sav-writer': writes .sav files from data and variable definitions
 */
declare module 'sav-reader' {
    import type { SavMeta } from './sav.types';

    // Reads .sav file from buffer
    export class SavBufferReader {
        constructor(buffer: Buffer);
        open(): Promise<void>;
        meta: SavMeta;
        readAllRows(): Promise<Record<string, unknown>[]>;
    }
}

declare module 'sav-writer' {
    import type { TransformedVariable } from './sav.types';

    // Numeric enum for variable types in sav-writer
    export const VariableType: {
        Numeric: number;
        String: number;
        Date: number;
        DateTime: number;
    };

    // Numeric enum for variable alignment
    export const VariableAlignment: {
        Left: number;
        Centre: number;
        Right: number;
    };

    // Numeric enum for variable measurement level
    export const VariableMeasure: {
        Nominal: number;
        Ordinal: number;
        Continuous: number;
    };

    // Save data and variable definitions to .sav file
    export function saveToFile(
        filePath: string,
        data: Array<Record<string, string | number | Date | null>>,
        variables: TransformedVariable[]
    ): void;
}
