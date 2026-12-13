import { useId } from 'react';
import { SWIRL_PATHS, SWIRL_VIEWBOX, WAVES_POLYGONS, WAVES_VIEWBOX } from './patternPaths';
import styles from './Pattern.module.css';

export type PatternKind = 'checker' | 'waves' | 'swirl';

type Props = {
  kind: PatternKind;
  animated?: boolean;
  className?: string;
};

export function Pattern({ kind, animated = false, className }: Props) {
  const id = useId();
  const classes = [styles.pattern, styles[kind], animated ? styles.animated : '', className ?? '']
    .filter(Boolean)
    .join(' ');

  if (kind === 'checker') {
    return (
      <svg className={classes} aria-hidden="true" focusable="false" data-pattern={kind}>
        <defs>
          <pattern id={id} width="20" height="20" patternUnits="userSpaceOnUse">
            <rect width="10" height="10" />
            <rect x="10" y="10" width="10" height="10" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill={`url(#${id})`} />
      </svg>
    );
  }

  if (kind === 'waves') {
    return (
      <svg
        className={classes}
        viewBox={WAVES_VIEWBOX}
        preserveAspectRatio="none"
        aria-hidden="true"
        focusable="false"
        data-pattern={kind}
      >
        {WAVES_POLYGONS.map((points) => (
          <polygon key={points.slice(0, 24)} points={points} />
        ))}
      </svg>
    );
  }

  return (
    <svg
      className={classes}
      viewBox={SWIRL_VIEWBOX}
      aria-hidden="true"
      focusable="false"
      data-pattern={kind}
    >
      {SWIRL_PATHS.map((d) => (
        <path key={d.slice(0, 24)} d={d} />
      ))}
    </svg>
  );
}
