import { useBack } from '@/lib/useBack';
import { useEffect, useState } from 'react';
import { t } from '@/i18n';
import { Header } from '@/ui';
import { useServices } from '@/lib/services';
import { pickPersisted, useAppStore } from '@/store';
import { DeleteSection } from '../components/DeleteSection';
import { ExportSection } from '../components/ExportSection';
import { ImportSection } from '../components/ImportSection';
import { StoredList } from '../components/StoredList';
import styles from '../styles/settings.module.css';

export function DataPage() {
  const goBack = useBack('/profile/settings');
  const state = useAppStore((current) => current);
  const data = pickPersisted(state);
  const { photos } = useServices();

  const [photoCount, setPhotoCount] = useState<number | null>(null);
  useEffect(() => {
    let cancelled = false;
    void photos.keys().then((result) => {
      if (!cancelled) setPhotoCount(result.ok ? result.value.length : null);
    });
    return () => {
      cancelled = true;
    };
  }, [photos, state.products, state.scans]);

  return (
    <section className={styles.page}>
      <Header back={{ onClick: goBack, label: t('settings.back') }} label={t('settings.label')} />
      <h1 className="display-l">{t('settings.dataTitle')}</h1>
      <StoredList data={data} photoCount={photoCount} />
      <ExportSection />
      <ImportSection />
      <DeleteSection />
    </section>
  );
}
