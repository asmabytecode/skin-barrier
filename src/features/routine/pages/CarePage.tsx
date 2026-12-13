import { useState } from 'react';
import { Navigate, useNavigate } from 'react-router-dom';
import { t } from '@/i18n';
import { ActionCard, Button, EmptyState } from '@/ui';
import { useCare } from '../hooks/useCare';
import styles from './CarePage.module.css';

export function CarePage() {
  const navigate = useNavigate();
  const care = useCare();
  const [builtOnOpen] = useState(() => care.setup.scenario !== null && care.routines.length > 0);

  if (!care.profile || !care.analysis) {
    return (
      <section className={styles.page}>
        <h1 className={styles.title}>{t('careStart.title')}</h1>
        <EmptyState title={t('care.needsProfile')}>
          <Button onClick={() => navigate('/test')}>{t('care.startTest')}</Button>
        </EmptyState>
      </section>
    );
  }

  if (builtOnOpen) return <Navigate to="/routine" replace />;

  return (
    <section className={styles.page}>
      <h1 className={styles.title}>{t('careStart.title')}</h1>
      <p className={styles.text}>{t('careStart.text')}</p>
      <div className={styles.choices}>
        <ActionCard
          tone="apricot"
          icon="scan"
          title={t('careStart.have')}
          text={t('careStart.haveText')}
          onClick={() => {
            care.build('partial', []);
            navigate('/scan');
          }}
        />
        <ActionCard
          tone="eucalyptus"
          icon="cal"
          title={t('careStart.none')}
          text={t('careStart.noneText')}
          onClick={() => {
            care.build('none', []);
            navigate('/');
          }}
        />
        <div className={styles.skip}>
          <Button fullWidth variant="secondary" onClick={() => navigate('/')}>
            {t('careStart.skip')}
          </Button>
        </div>
      </div>
    </section>
  );
}
