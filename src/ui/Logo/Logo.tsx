import logoFull from './logo-full.svg';
import logoInverse from './logo-inverse.svg';
import logoMark from './logo-mark.svg';
import styles from './Logo.module.css';

type Variant = 'full' | 'compact' | 'inverse' | 'mark' | 'splash';

const SIZE: Record<Variant, { src: string; width: number; height: number }> = {
  full: { src: logoFull, width: 284, height: 91 },
  compact: { src: logoFull, width: 125, height: 40 },
  inverse: { src: logoInverse, width: 284, height: 91 },
  mark: { src: logoMark, width: 48, height: 48 },
  splash: { src: logoMark, width: 144, height: 144 },
};

type Props = {
  variant?: Variant;
  label: string;
};

export function Logo({ variant = 'full', label }: Props) {
  const { src, width, height } = SIZE[variant];
  return <img className={styles.logo} src={src} width={width} height={height} alt={label} />;
}
