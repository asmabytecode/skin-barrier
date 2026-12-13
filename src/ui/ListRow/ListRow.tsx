import type { ReactNode } from 'react';
import { Icon, type IconName } from '../Icon';
import styles from './ListRow.module.css';

type Props = {
  label: string;
  icon?: IconName;
  trailing?: ReactNode;
  onClick: () => void;
};

export function ListRow({ label, icon, trailing, onClick }: Props) {
  return (
    <button type="button" className={styles.row} onClick={onClick}>
      {icon ? <Icon name={icon} /> : null}
      <span className={styles.label}>{label}</span>
      {trailing ?? <Icon name="next" />}
    </button>
  );
}
