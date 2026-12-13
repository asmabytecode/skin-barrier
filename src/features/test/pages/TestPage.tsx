import { useMemo } from 'react';
import { Navigate, useNavigate, useSearchParams } from 'react-router-dom';
import { t } from '@/i18n';
import { useBack } from '@/lib/useBack';
import { useAppStore } from '@/store';
import { Button, EmptyState, Header, ProgressBar } from '@/ui';
import { AnalysisLoader, canAnimate } from '../components/AnalysisLoader';
import { QuestionView } from '../components/QuestionView';
import { useTestFlow } from '../hooks/useTestFlow';
import styles from './TestPage.module.css';

const RESULT = '/test/result';

const pad = (value: number) => String(value).padStart(2, '0');

export function TestPage() {
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const only = params.get('only');
  const scope = useMemo(() => (only ? only.split(',').filter(Boolean) : null), [only]);
  const flow = useTestFlow(scope);
  const hasProfile = useAppStore((state) => state.profile !== null);
  const goBack = useBack(only ? '/profile' : '/');

  if (flow.finished) {
    return canAnimate() ? (
      <AnalysisLoader onDone={() => navigate(RESULT, { replace: true })} />
    ) : (
      <Navigate to={RESULT} replace />
    );
  }

  const exit = () => (hasProfile ? goBack() : navigate('/', { replace: true }));
  const { current } = flow;
  if (!current) {
    return (
      <main className={styles.page}>
        <Header back={{ onClick: exit, label: t('test.exit') }} label={t('test.label')} />
        <EmptyState title={t('test.empty')} />
      </main>
    );
  }

  return (
    <main className={styles.page}>
      <Header
        back={
          flow.index > 0
            ? { onClick: flow.back, label: t('test.back') }
            : { onClick: exit, label: t('test.exit') }
        }
        label={t('test.label')}
      />
      <div className={styles.progress}>
        <span className="caps" aria-hidden="true">
          {t('test.counter', { current: pad(flow.index + 1), total: pad(flow.total) })}
        </span>
        <ProgressBar
          value={flow.index + 1}
          max={flow.total}
          label={t('test.progressLabel')}
          valueText={t('test.progressText', { current: flow.index + 1, total: flow.total })}
        />
      </div>

      <QuestionView
        key={current.id}
        question={current}
        answers={flow.answers}
        onSelect={flow.select}
        onOtherText={flow.setOtherText}
        onText={flow.setText}
      />

      <div className={styles.footer}>
        <Button fullWidth disabled={!flow.canGoNext} onClick={flow.next}>
          {flow.isLast ? t('test.finish') : t('test.next')}
        </Button>
        {current.required ? null : (
          <Button fullWidth variant="secondary" onClick={flow.skip}>
            {t('test.skip')}
          </Button>
        )}
      </div>
    </main>
  );
}
