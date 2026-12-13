import { Icon, type IconName } from '../Icon';
import styles from './StatusStamp.module.css';

export type StampStatus = 'may_fit' | 'caution' | 'personal_warnings' | 'insufficient_info';

const ICON: Record<StampStatus, IconName | '?'> = {
  may_fit: 'check',
  caution: 'alert',
  personal_warnings: 'x',
  insufficient_info: '?',
};

type Props = {
  status: StampStatus;
  label: string;
  size?: 'm' | 's';
};

export function StatusStamp({ status, label, size = 'm' }: Props) {
  const icon = ICON[status];
  return (
    <span className={`${styles.stamp} ${styles[status]} ${styles[size]}`}>
      <span className={styles.badge} aria-hidden="true">
        {icon === '?' ? (
          <span className={styles.question}>{'?'}</span>
        ) : (
          <Icon name={icon} size={16} />
        )}
      </span>
      <span className={styles.word}>{label}</span>
    </span>
  );
}
