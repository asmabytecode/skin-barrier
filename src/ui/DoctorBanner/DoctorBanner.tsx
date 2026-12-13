import { t } from '@/i18n';
import styles from './DoctorBanner.module.css';

type Props = {
  message: string | null;
};

export function DoctorBanner({ message }: Props) {
  return (
    <div className={styles.banner} role="alert">
      <span className={styles.mark} aria-hidden="true">
        {'!'}
      </span>
      <div className={styles.text}>
        <h2 className={styles.title}>{t('profile.doctorBannerTitle')}</h2>
        <p>{message ?? t('common.contentPending')}</p>
      </div>
    </div>
  );
}
