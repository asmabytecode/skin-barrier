import { t } from '@/i18n';
import { Icon } from '../Icon';
import styles from './MedicalDisclaimer.module.css';

type Props = { text: string };

export function MedicalDisclaimer({ text }: Props) {
  return (
    <aside className={styles.box} role="note" aria-label={t('disclaimer.label')}>
      <Icon name="alert" size={22} />
      <p>{text}</p>
    </aside>
  );
}
