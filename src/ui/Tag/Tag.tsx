import type { ReactNode } from 'react';
import styles from './Tag.module.css';

export type TagTone = 'outline' | 'dashed' | 'ink' | 'eucalyptus' | 'apricot' | 'lavender';

type Props = {
  children: ReactNode;
  tone?: TagTone;
  size?: 's' | 'm';
};

export function Tag({ children, tone = 'outline', size = 's' }: Props) {
  return <span className={`${styles.tag} ${styles[tone]} ${styles[size]}`}>{children}</span>;
}
