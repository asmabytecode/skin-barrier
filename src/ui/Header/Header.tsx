import type { ReactNode } from 'react';
import { BackButton } from '../BackButton';
import styles from './Header.module.css';

type Props = {
  label?: string;
  back?: { onClick: () => void; label: string };
  actions?: ReactNode;
};

export function Header({ label, back, actions }: Props) {
  const centered = Boolean(back && actions);
  return (
    <div className={styles.header}>
      {back ? <BackButton onClick={back.onClick} label={back.label} /> : null}
      {label ? (
        <span className={centered ? `${styles.label} ${styles.center}` : styles.label}>
          {label}
        </span>
      ) : (
        <span />
      )}
      {actions ? <div className={styles.actions}>{actions}</div> : null}
    </div>
  );
}
