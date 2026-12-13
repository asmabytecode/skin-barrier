import { useSyncExternalStore } from 'react';
import type { ProductCategory, Slot } from '@/types';

export type ScanTarget = {
  slot: Slot;
  category: ProductCategory;
  name: string;
  stepId?: string;
};

let target: ScanTarget | null = null;
const listeners = new Set<() => void>();

export function setScanTarget(next: ScanTarget | null): void {
  target = next;
  listeners.forEach((listener) => listener());
}

export function getScanTarget(): ScanTarget | null {
  return target;
}

export function useScanTarget(): ScanTarget | null {
  return useSyncExternalStore((listener) => {
    listeners.add(listener);
    return () => void listeners.delete(listener);
  }, getScanTarget);
}
