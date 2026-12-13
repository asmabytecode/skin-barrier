import { useId } from 'react';
import styles from './Chip.module.css';

type Props = {
  label: string;
  kind: 'radio' | 'checkbox';
  name: string;
  value: string;
  selected: boolean;
  onChange: () => void;
  description?: string;
  appearance?: 'row' | 'card';
  number?: number;
};

export function Chip({
  label,
  kind,
  name,
  value,
  selected,
  onChange,
  description,
  appearance = 'card',
  number,
}: Props) {
  const id = useId();
  const labelId = `${id}-label`;
  const descriptionId = `${id}-description`;
  const className = [styles.chip, styles[appearance], selected ? styles.selected : '']
    .filter(Boolean)
    .join(' ');
  return (
    <label className={className} data-selected={selected ? 'true' : 'false'}>
      <input
        className={styles.input}
        type={kind}
        name={name}
        value={value}
        checked={selected}
        onChange={onChange}
        aria-labelledby={labelId}
        aria-describedby={description ? descriptionId : undefined}
      />
      {number !== undefined ? (
        <span className={styles.number} aria-hidden="true">
          {String(number).padStart(2, '0')}
        </span>
      ) : null}
      <span id={labelId} className={styles.label}>
        {label}
      </span>
      {description ? (
        <span id={descriptionId} className={styles.description}>
          {description}
        </span>
      ) : null}
      <span
        className={`${styles.control} ${kind === 'radio' ? styles.radio : styles.checkbox}`}
        aria-hidden="true"
      >
        {selected ? (
          <svg className={styles.check} viewBox="0 0 24 24" width="18" height="18">
            <path
              d="M5 12.5L9.5 17L19 7.5"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        ) : null}
      </span>
    </label>
  );
}
