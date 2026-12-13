import type { ObservationSeverity } from '@/types';

const SHAPES: Record<ObservationSeverity, string> = {
  important: 'M12 3 21 12 12 21 3 12Z',
  attention: 'M12 4 21 20H3Z',
  info: 'M12 4a8 8 0 1 0 0 16a8 8 0 0 0 0-16Z',
};

export function SeverityIcon({ severity }: { severity: ObservationSeverity }) {
  return (
    <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true" focusable="false">
      <path
        d={SHAPES[severity]}
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
      />
    </svg>
  );
}
