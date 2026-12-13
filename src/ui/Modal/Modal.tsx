import { useId, useRef, type ReactNode } from 'react';
import { DismissOnBack } from '../hooks/DismissOnBack';
import { useFocusTrap } from '../hooks/useFocusTrap';
import styles from './Modal.module.css';

type Props = {
  title: string;
  children: ReactNode;
  actions: ReactNode;
  onClose: () => void;
  tone?: 'lavender' | 'ink' | 'apricot' | 'eucalyptus';
};

export function Modal({ title, children, actions, onClose, tone = 'lavender' }: Props) {
  const titleId = useId();
  const dialogRef = useRef<HTMLDivElement>(null);
  useFocusTrap(dialogRef, onClose);

  return (
    <div className={styles.backdrop}>
      <DismissOnBack onDismiss={onClose} />
      <div
        ref={dialogRef}
        className={styles.dialog}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
      >
        <h2 id={titleId} className={`${styles.title} ${styles[tone]}`}>
          <span aria-hidden="true">{'✕'}</span>
          <span className={styles.titleText}>{title}</span>
          <span aria-hidden="true">{'✕'}</span>
        </h2>
        <div className={styles.body}>{children}</div>
        <div className={styles.actions}>{actions}</div>
      </div>
    </div>
  );
}
