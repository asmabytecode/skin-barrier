import { t } from '@/i18n';
import { Button } from '../Button';
import { Card } from '../Card';
import { Sheet } from '../Sheet';
import { Tag } from '../Tag';
import styles from './IngredientSheet.module.css';

type Ingredient = {
  inci: string;
  nameUk?: string | null;
  plainWhat?: string | null;
  purpose?: string | null;
  plainCaution?: string | null;
};

type Props = {
  ingredient: Ingredient | null;
  fallbackName: string;
  matchLabel: string | null;
  personal: boolean | null;
  onClose: () => void;
};

const filled = (value: string | null | undefined): value is string =>
  value !== null && value !== undefined && value.trim() !== '';

export function IngredientSheet({
  ingredient,
  fallbackName,
  matchLabel,
  personal,
  onClose,
}: Props) {
  const title = ingredient?.inci ?? fallbackName;
  const rows = [
    { label: t('scan.plainWhat'), value: ingredient?.plainWhat, tone: 'ink' as const },
    { label: t('scan.plainPurpose'), value: ingredient?.purpose, tone: 'lavender' as const },
    { label: t('scan.plainCaution'), value: ingredient?.plainCaution, tone: 'apricot' as const },
  ];
  const nothing = rows.every((row) => !filled(row.value));

  return (
    <Sheet
      title={title}
      eyebrow={t('scan.componentEyebrow')}
      onClose={onClose}
      closeLabel={t('scan.plainClose')}
      footer={
        <Button fullWidth onClick={onClose}>
          {t('scan.plainClose')}
        </Button>
      }
    >
      {matchLabel ? (
        <span>
          <Tag>{matchLabel}</Tag>
        </span>
      ) : null}
      {filled(ingredient?.nameUk) ? <p className={styles.text}>{ingredient.nameUk}</p> : null}
      {nothing ? (
        <Card title={t('scan.whatCard')} tone="ink">
          <div className={styles.pending}>
            <p className={styles.pendingTitle}>{t('scan.plainPending')}</p>
            <span className={styles.skeleton} aria-hidden="true" />
            <span className={`${styles.skeleton} ${styles.short}`} aria-hidden="true" />
          </div>
        </Card>
      ) : (
        rows.map((row) =>
          filled(row.value) ? (
            <Card key={row.label} title={row.label} tone={row.tone}>
              <p className={styles.text}>{row.value}</p>
            </Card>
          ) : null,
        )
      )}
      {personal === null ? null : (
        <Card title={t('scan.forYouCard')} tone={personal ? 'apricot' : 'eucalyptus'}>
          <p className={styles.text}>
            {personal ? t('scan.forYouPersonal') : t('scan.forYouNone')}
          </p>
        </Card>
      )}
    </Sheet>
  );
}
