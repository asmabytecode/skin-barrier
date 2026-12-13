import type { SafetyFlag } from './enums';

export const SAFETY_MESSAGE_IDS = {
  emergency: 'safety-emergency',
  seeDoctor: 'safety-see_doctor',
} as const;

export function safetyNoteId(flag: SafetyFlag): string {
  return `safety-note-${flag}`;
}
