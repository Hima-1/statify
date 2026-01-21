import os from 'os';
import path from 'path';

export const PORT: number = parseInt(process.env.PORT || '5000', 10);

export const MAX_UPLOAD_SIZE_MB: number = 10;

export const getTempDir = (): string => path.join(os.tmpdir(), 'statify');

export const RATE_LIMIT_ENABLED: boolean = false;
export const DEBUG_SAV: boolean = false;

export const ALLOWED_ORIGINS: string[] = [
  'https://statify-dev.student.stis.ac.id',
  'http://statify-dev.student.stis.ac.id',
  'https://statify.stis.ac.id',
  'http://statify.stis.ac.id',
  'http://localhost:3001',
  'http://localhost:3000',
];

export const RATE_LIMIT_WINDOW_MS = 15 * 60 * 1000; // 15 minutes
export const RATE_LIMIT_MAX = 100; // Max quota per key per window
