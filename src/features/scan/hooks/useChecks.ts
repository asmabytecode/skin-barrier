import { useCallback, useMemo } from 'react';
import { useServices } from '@/lib/services';
import { analyzeProduct, needsComposition } from '@/logic/analyze';
import { analyzeSavedProfile } from '@/logic/profile';
import { useAppStore, useAppStoreApi } from '@/store';
import type { Product, ScanResult } from '@/types';

export function useChecks() {
  const { content, clock, ids } = useServices();
  const store = useAppStoreApi();
  const profile = useAppStore((state) => state.profile);
  const testAnswers = useAppStore((state) => state.testDraft.answers);

  const analysis = useMemo(
    () => (profile ? analyzeSavedProfile(profile, testAnswers, content.bundle) : null),
    [profile, testAnswers, content],
  );

  const check = useCallback(
    (product: Product): ScanResult | null => {
      if (!profile || !analysis || needsComposition(product)) return null;
      const state = store.getState();
      const inCollection = state.products.some((entry) => entry.id === product.id);
      const previous = state.scans.find(
        ({ productSnapshot: old }) =>
          old.id === product.id ||
          (!inCollection &&
            old.inciRaw === product.inciRaw &&
            old.name === product.name &&
            old.category === product.category),
      );
      const result = analyzeProduct({
        id: previous?.id ?? `scan-${ids.next()}`,
        product: previous ? { ...product, id: previous.productSnapshot.id } : product,
        profile,
        analysis,
        routines: state.routine,
        products: state.products,
        content: content.bundle,
        now: clock.now(),
      });
      if (previous) state.actions.scans.update(previous.id, result);
      else state.actions.scans.add(result);
      return result;
    },
    [profile, analysis, store, ids, content, clock],
  );

  return { profile, analysis, check };
}
