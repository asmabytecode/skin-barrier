import { ICON_PATHS, type IconName } from './iconPaths';
import styles from './Icon.module.css';

type Props = {
  name: IconName;
  label?: string;
  size?: number;
  className?: string;
};

export function Icon({ name, label, size = 24, className }: Props) {
  return (
    <svg
      className={className ? `${styles.icon} ${className}` : styles.icon}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      role={label ? 'img' : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      focusable="false"
    >
      {ICON_PATHS[name].map((d) => (
        <path key={d} d={d} />
      ))}
    </svg>
  );
}
