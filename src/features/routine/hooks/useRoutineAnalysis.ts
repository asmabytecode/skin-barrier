import { useMemo } from 'react';
import { useServices } from '@/lib/services';
import { analyzeSavedProfile } from '@/logic/profile';
import { analyzeRoutine, routineProducts } from '@/logic/routine';
import { useAppStore } from '@/store';

export function useRoutineAnalysis() {
  const { content } = useServices();
  const profile = useAppStore((state) => state.profile);
  const routines = useAppStore((state) => state.routine);
  const products = useAppStore((state) => state.products);
  const testAnswers = useAppStore((state) => state.testDraft.answers);
  const bundle = content.bundle;

  const analysis = useMemo(
    () => (profile ? analyzeSavedProfile(profile, testAnswers, bundle) : null),
    [profile, testAnswers, bundle],
  );

  const productCount = useMemo(
    () => routineProducts(routines, products).length,
    [routines, products],
  );

  const observations = useMemo(
    () =>
      profile && analysis ? analyzeRoutine(routines, products, profile, analysis, bundle) : [],
    [profile, analysis, routines, products, bundle],
  );

  return { profile, products, observations, productCount, bundle };
}
