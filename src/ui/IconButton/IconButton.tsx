import { Icon, type IconName } from '../Icon';
import styles from './IconButton.module.css';

type Props = {
  icon: IconName;
  label: string;
  onClick: () => void;
  variant?: 'outline' | 'filled' | 'plain';
};

export function IconButton({ icon, label, onClick, variant = 'outline' }: Props) {
  return (
    <button
      type="button"
      className={`${styles.button} ${styles[variant]}`}
      onClick={onClick}
      aria-label={label}
    >
      <Icon name={icon} />
    </button>
  );
}
