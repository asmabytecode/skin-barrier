import { useMemo } from 'react';
import { Navigate } from 'react-router-dom';
import { useServices } from '@/lib/services';
import { useBack } from '@/lib/useBack';
import { analyzeSavedProfile } from '@/logic/profile';
import { useAppStore } from '@/store';
import { SkinDetails } from '../components/SkinDetails';

export function ProfileSkinPage() {
  const goBack = useBack('/profile');
  const { content } = useServices();
  const profile = useAppStore((state) => state.profile);
  const answers = useAppStore((state) => state.testDraft.answers);
  const bundle = content.bundle;

  const analysis = useMemo(
    () => (profile ? analyzeSavedProfile(profile, answers, bundle) : null),
    [profile, answers, bundle],
  );

  if (!profile || !analysis) return <Navigate to="/profile" replace />;

  return <SkinDetails profile={profile} analysis={analysis} bundle={bundle} onClose={goBack} />;
}
