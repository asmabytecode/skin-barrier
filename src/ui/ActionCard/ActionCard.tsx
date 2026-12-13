import { Icon, type IconName } from '../Icon';
import styles from './ActionCard.module.css';

type Props = {
  icon?: IconName;
  title: string;
  text?: string;
  eyebrow?: string;
  tone?: 'paper' | 'ink' | 'eucalyptus' | 'apricot' | 'lavender';
  dashed?: boolean;
  badge?: { tone: 'eucalyptus' | 'apricot' | 'ink' | 'paper'; symbol: string };
  size?: 'l' | 'm';
  onClick: () => void;
};

export function ActionCard({
  icon,
  title,
  text,
  eyebrow,
  tone = 'paper',
  dashed = false,
  badge,
  size = 'l',
  onClick,
}: Props) {
  const classes = [styles.card, styles[tone], styles[size], dashed ? styles.dashed : '']
    .filter(Boolean)
    .join(' ');
  return (
    <button type="button" className={classes} onClick={onClick}>
      {badge ? (
        <span className={`${styles.badge} ${styles[`badge-${badge.tone}`]}`} aria-hidden="true">
          {badge.symbol}
        </span>
      ) : icon ? (
        <span className={styles.circle} aria-hidden="true">
          <Icon name={icon} />
        </span>
      ) : null}
      <span className={styles.text}>
        {eyebrow ? <span className={styles.eyebrow}>{eyebrow}</span> : null}
        <span className={styles.title}>{title}</span>
        {text ? <span className={styles.line}>{text}</span> : null}
      </span>
      <Icon name="next" />
    </button>
  );
}
