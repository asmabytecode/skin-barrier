import { useEffect, useRef } from 'react';
import { Navigate, useNavigate, useParams } from 'react-router-dom';
import { t } from '@/i18n';
import { useBack } from '@/lib/useBack';
import { needsComposition } from '@/logic/analyze';
import { useAppStore } from '@/store';
import { Header, LoadingState } from '@/ui';
import { useChecks } from '../hooks/useChecks';
import styles from '../styles/scan.module.css';

export function CheckProductPage() {
  const goBack = useBack('/scan');
  const { productId } = useParams();
  const navigate = useNavigate();
  const product = useAppStore((state) => state.products.find((entry) => entry.id === productId));
  const { profile, check } = useChecks();
  const done = useRef(false);

  useEffect(() => {
    if (done.current || !product || !profile || needsComposition(product)) return;
    done.current = true;
    const result = check(product);
    if (result) navigate(`/scan/result/${result.id}`, { replace: true });
  }, [product, profile, check, navigate]);

  if (!product) return <p role="status">{t('products.notFound')}</p>;
  if (!profile) return <Navigate to="/scan" replace />;
  if (needsComposition(product)) return <Navigate to={`/care/products/${product.id}`} replace />;
  return (
    <section className={styles.page}>
      <Header back={{ onClick: goBack, label: t('common.back') }} />
      <LoadingState label={t('scan.checking')} />
    </section>
  );
}
