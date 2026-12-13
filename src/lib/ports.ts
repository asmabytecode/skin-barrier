import type { ContentProvider } from '@/types';
import type { Result } from './result';

export type StorageErrorCode = 'unavailable' | 'quota' | 'unknown';
export type StorageError = { readonly code: StorageErrorCode };

export interface StorageAdapter {
  getItem(key: string): Result<string | null, StorageError>;
  setItem(key: string, value: string): Result<void, StorageError>;
  removeItem(key: string): Result<void, StorageError>;
}

export interface Clock {
  now(): number;
}

export interface IdGenerator {
  next(): string;
}

export type LogLevel = 'debug' | 'info' | 'warn' | 'error';
export type LogContext = Readonly<Record<string, string | number | boolean>>;

export interface Logger {
  debug(message: string, context?: LogContext): void;
  info(message: string, context?: LogContext): void;
  warn(message: string, context?: LogContext): void;
  error(message: string, context?: LogContext): void;
}

export type { ContentProvider };

export type LabelReaderErrorCode =
  | 'NETWORK'
  | 'TIMEOUT'
  | 'RATE_LIMITED'
  | 'NO_INGREDIENTS_FOUND'
  | 'IMAGE_TOO_LARGE'
  | 'UNSUPPORTED_FORMAT'
  | 'BAD_REQUEST'
  | 'BAD_RESPONSE'
  | 'UNAVAILABLE';
export type LabelReaderError = { readonly code: LabelReaderErrorCode };

export type LabelReading = {
  readonly ingredientsText: string;
  readonly productName: string | null;
  readonly brand: string | null;
  readonly categoryGuess: string | null;
  readonly language: string;
  readonly confidence: number;
};

export interface LabelReader {
  readonly onDevice?: boolean;
  analyze(image: Blob): Promise<Result<LabelReading, LabelReaderError>>;
}

export type PhotoStoreErrorCode = 'unavailable' | 'quota' | 'unknown';
export type PhotoStoreError = { readonly code: PhotoStoreErrorCode };

export interface PhotoStore {
  put(id: string, photo: Blob): Promise<Result<void, PhotoStoreError>>;
  get(id: string): Promise<Result<Blob | null, PhotoStoreError>>;
  remove(id: string): Promise<Result<void, PhotoStoreError>>;
  keys(): Promise<Result<string[], PhotoStoreError>>;
  retainOnly(ids: readonly string[]): Promise<Result<void, PhotoStoreError>>;
  clear(): Promise<Result<void, PhotoStoreError>>;
}
