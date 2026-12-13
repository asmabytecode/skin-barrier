import { t } from '@/i18n';
import { Background, Logo } from '@/ui';
import styles from './Splash.module.css';

export function Splash() {
  return (
    <div className={styles.splash} aria-hidden="true">
      <Background variant="waves" animated>
        <div className={styles.inner}>
          <div className={styles.logo}>
            <div className={styles.icon}>
              <Logo variant="splash" label={t('brand.name')} />
            </div>
            <div className={styles.word}>
              <Logo variant="full" label={t('brand.name')} />
            </div>
          </div>
        </div>
      </Background>
    </div>
  );
}
