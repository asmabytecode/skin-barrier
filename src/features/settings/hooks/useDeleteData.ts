import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { t } from '@/i18n';
import { removeAccount } from '@/lib/account';
import { useServices } from '@/lib/services';
import { createInitialData, pickPersisted, useAppStoreApi } from '@/store';
import { deleteCategory, photoIdsToKeep, type DataCategory } from '../utils/dataCategories';

export type PendingDelete = DataCategory | 'all' | null;

export function useDeleteData() {
  const { clock, photos, storage } = useServices();
  const store = useAppStoreApi();
  const navigate = useNavigate();
  const [pending, setPending] = useState<PendingDelete>(null);
  const [done, setDone] = useState(false);
  const [photoError, setPhotoError] = useState(false);

  const ask = (what: Exclude<PendingDelete, null>) => {
    setDone(false);
    setPending(what);
  };

  const confirm = () => {
    if (pending === null) return;
    const { actions } = store.getState();
    const keep = photoIdsToKeep(pickPersisted(store.getState()), pending);
    if (pending === 'all') {
      removeAccount(storage);
      actions.replaceAll({ ...createInitialData(), onboarding: { completed: true } });
    } else {
      const nowIso = new Date(clock.now()).toISOString();
      actions.replaceAll(deleteCategory(pickPersisted(store.getState()), pending, nowIso));
    }
    const everything = pending === 'all';
    setPending(null);
    setDone(true);
    setPhotoError(false);
    const startOver = () => {
      if (everything) navigate('/onboarding', { replace: true });
    };
    if (keep === null) return startOver();
    void (everything ? photos.clear() : photos.retainOnly(keep)).then((cleaned) => {
      if (cleaned.ok) startOver();
      else setPhotoError(true);
    });
  };

  const title =
    pending === 'all'
      ? t('settings.deleteAllQuestion')
      : pending
        ? t('settings.categoryTitle', { name: t(`settings.category.${pending}`) })
        : '';
  const text =
    pending === 'all'
      ? t('settings.deleteAllText')
      : pending
        ? t(`settings.categoryText.${pending}`)
        : '';

  return { pending, ask, cancel: () => setPending(null), confirm, done, photoError, title, text };
}
