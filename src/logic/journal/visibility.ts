import type { Settings, SkinProfile } from '@/types';

export type JournalFieldVisibility = {
  cyclePeriod: boolean;
  shavingIrritation: boolean;
};

export function journalFieldVisibility(
  profile: SkinProfile | null,
  settings: Settings,
): JournalFieldVisibility {
  return {
    cyclePeriod: profile?.cycle.status === 'noticed' || settings.cycleTrackingVisible,
    shavingIrritation: settings.showShavingField,
  };
}
