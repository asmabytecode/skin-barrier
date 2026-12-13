import { useId, type ReactNode } from 'react';
import { Icon } from '../Icon';
import styles from './StepRow.module.css';

type Props = {
  name: string;
  detail?: string;
  done: boolean;
  onToggle?: (done: boolean) => void;
  onOpen?: () => void;
  openLabel?: string;
  tag?: ReactNode;
  stateLabel?: string;
};

export function StepRow({
  name,
  detail,
  done,
  onToggle,
  onOpen,
  openLabel,
  tag,
  stateLabel,
}: Props) {
  const id = useId();
  const box = (
    <span className={done ? `${styles.box} ${styles.done}` : styles.box} aria-hidden="true">
      {done ? <Icon name="check" size={18} /> : null}
    </span>
  );
  const text = (
    <span className={done ? `${styles.text} ${styles.crossed}` : styles.text}>
      <span id={id} className={styles.name}>
        {name}
      </span>
      {detail ? <span className={styles.detail}>{detail}</span> : null}
    </span>
  );
  return (
    <div className={styles.row}>
      {onToggle ? (
        <label className={styles.check}>
          <input
            type="checkbox"
            className={styles.input}
            checked={done}
            aria-labelledby={id}
            onChange={(event) => onToggle(event.target.checked)}
          />
          {box}
        </label>
      ) : (
        <span className={styles.check} role="img" aria-label={stateLabel}>
          {box}
        </span>
      )}
      {onOpen ? (
        <button type="button" className={styles.open} onClick={onOpen} aria-label={openLabel}>
          {text}
        </button>
      ) : (
        text
      )}
      {tag ? <span className={styles.tag}>{tag}</span> : null}
    </div>
  );
}
