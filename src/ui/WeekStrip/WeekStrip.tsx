import styles from './WeekStrip.module.css';

export type DayMark = 'full' | 'partial' | 'none';

export type WeekDay = {
  date: string;
  weekday: string;
  day: string;
  mark: DayMark;
  label: string;
};

type Props = {
  days: readonly WeekDay[];
  selected: string;
  onSelect: (date: string) => void;
  label: string;
};

export function WeekStrip({ days, selected, onSelect, label }: Props) {
  return (
    <nav aria-label={label}>
      <ol className={styles.strip}>
        {days.map((day) => {
          const isSelected = day.date === selected;
          return (
            <li key={day.date}>
              <button
                type="button"
                className={isSelected ? `${styles.day} ${styles.selected}` : styles.day}
                aria-current={isSelected ? 'date' : undefined}
                aria-label={day.label}
                onClick={() => onSelect(day.date)}
              >
                <span className={styles.weekday}>{day.weekday}</span>
                <span className={styles.number}>{day.day}</span>
                <span className={`${styles.mark} ${styles[day.mark]}`} aria-hidden="true" />
              </button>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
