import { Button } from '../Button';
import styles from './PhotoPreview.module.css';

type Props = {
  src: string;
  alt: string;
  removeLabel?: string;
  onRemove?: () => void;
};

export function PhotoPreview({ src, alt, removeLabel, onRemove }: Props) {
  return (
    <figure className={styles.figure}>
      <img className={styles.image} src={src} alt={alt} />
      {removeLabel && onRemove ? (
        <Button variant="secondary" onClick={onRemove}>
          {removeLabel}
        </Button>
      ) : null}
    </figure>
  );
}
