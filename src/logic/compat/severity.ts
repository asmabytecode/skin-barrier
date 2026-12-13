import type { CompatStatus } from '@/schemas';

const SEVERITY: Readonly<Record<CompatStatus, number>> = {
  not_recommended_for_profile: 0,
  caution: 1,
  insufficient_info: 2,
  no_known_conflicts: 3,
};

export function compatSeverity(status: CompatStatus): number {
  return SEVERITY[status];
}
