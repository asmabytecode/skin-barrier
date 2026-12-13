import { useId, type ReactNode } from 'react';
import { SectionBar, type Tone } from './SectionBar';
import styles from './Card.module.css';

type Props = {
  children?: ReactNode;
  title?: ReactNode;
  tone?: Tone;
  variant?: 'plain' | 'dashed' | 'filled';
  fill?: Tone;
  level?: 2 | 3;
  className?: string;
};

export function Card({
  children,
  title,
  tone = 'ink',
  variant = 'plain',
  fill,
  level = 2,
  className,
}: Props) {
  const id = useId();
  const classes = [
    styles.card,
    styles[variant],
    variant === 'filled' && fill ? styles[`fill-${fill}`] : '',
    className ?? '',
  ]
    .filter(Boolean)
    .join(' ');
  return (
    <section className={classes} aria-labelledby={title ? id : undefined}>
      {title ? (
        <SectionBar tone={tone} level={level} id={id}>
          {title}
        </SectionBar>
      ) : null}
      {children ? <div className={styles.body}>{children}</div> : null}
    </section>
  );
}
