import { useMemo } from 'react';
import { useServices } from '@/lib/services';
import { buildProfile } from '@/logic/profile';
import { useAppStore, useAppStoreApi } from '@/store';

export function useProfileBuilder() {
  const { content, clock, ids } = useServices();
  const store = useAppStoreApi();
  const draft = useAppStore((state) => state.testDraft);
  const existing = useAppStore((state) => state.profile);

  const finished = draft.startedAt !== null && draft.currentQuestionId === null;
  const bundle = content.bundle;

  const revision = (existing?.revision ?? 0) + 1;

  const built = useMemo(() => {
    if (!finished) return null;
    const now = clock.now();
    const createdAt = existing?.createdAt ?? new Date(now).toISOString();
    return buildProfile(draft.answers, bundle, now, {
      id: existing?.id ?? 'proposal',
      revision,
      createdAt,
      reactionIngredients: existing?.reactionIngredients ?? [],
    });
  }, [finished, draft.answers, bundle, clock, existing, revision]);

  const confirm = () => {
    if (!built) return;
    const now = clock.now();
    const { profile } = buildProfile(store.getState().testDraft.answers, bundle, now, {
      id: existing?.id ?? ids.next(),
      revision,
      createdAt: existing?.createdAt ?? new Date(now).toISOString(),
      reactionIngredients: existing?.reactionIngredients ?? [],
    });
    store.getState().actions.profile.set(profile);
  };

  return { built, confirm, hasSavedProfile: existing !== null };
}
