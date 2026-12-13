import type { ReactNode } from 'react';
import { Card, type Tone } from '../Card';
import { Icon, type IconName } from '../Icon';
import styles from './StateView.module.css';

type Props = {
  title: string;
  text: string;
  icon?: IconName;
  tone?: Tone;
  action?: ReactNode;
  role?: 'alert' | 'status';
};

export function StateView({
  title,
  text,
  icon = 'alert',
  tone = 'ink',
  action,
  role = 'status',
}: Props) {
  return (
    <div role={role}>
      <Card title={title} tone={tone}>
        <p className={styles.line}>
          <Icon name={icon} />
          <span>{text}</span>
        </p>
        {action}
      </Card>
    </div>
  );
}

type EmptyProps = { title: string; text?: string; children?: ReactNode };

export function EmptyState({ title, text, children }: EmptyProps) {
  return (
    <div className={styles.empty} role="status">
      <p className={styles.emptyTitle}>{title}</p>
      {text ? <p className={styles.emptyText}>{text}</p> : null}
      {children}
    </div>
  );
}

export function LoadingState({ label }: { label: string }) {
  return (
    <p className={styles.loading} role="status">
      {label}
    </p>
  );
}
