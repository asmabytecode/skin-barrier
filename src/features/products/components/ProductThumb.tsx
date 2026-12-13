import { t } from '@/i18n';
import { usePhoto } from '@/lib/services';
import styles from '../styles/products.module.css';

export function ProductThumb({ productId }: { productId: string }) {
  const photo = usePhoto(productId);
  return photo.url ? (
    <img className={styles.thumb} src={photo.url} alt={t('photo.productAlt')} />
  ) : null;
}
