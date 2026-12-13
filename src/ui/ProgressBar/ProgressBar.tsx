import styles from './ProgressBar.module.css';

type Props = {
  value: number;
  max: number;
  label: string;
  valueText: string;
};

export function ProgressBar({ value, max, label, valueText }: Props) {
  const segments = Array.from({ length: Math.max(1, max) }, (_, index) => index < value);
  return (
    <div
      className={styles.progress}
      role="progressbar"
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={max}
      aria-valuenow={value}
      aria-valuetext={valueText}
    >
      {segments.map((filled, index) => (
        <span
          key={index}
          className={filled ? `${styles.segment} ${styles.filled}` : styles.segment}
        />
      ))}
    </div>
  );
}
