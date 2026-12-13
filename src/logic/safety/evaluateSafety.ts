import {
  QUESTION_IDS,
  emergencyFlagSchema,
  safetyFlagSchema,
  type EmergencyFlag,
  type SafetyFlag,
} from '@/schemas';
import type { TestAnswers } from '@/types';

export type SafetyLevel = 'none' | 'see_doctor' | 'emergency';

export type SafetyResult = {
  level: SafetyLevel;
  reasons: (SafetyFlag | EmergencyFlag)[];
  medicalNotes: SafetyFlag[];
};

const SEE_DOCTOR_FLAGS: readonly SafetyFlag[] = safetyFlagSchema.options;
const NOTE_FLAGS: readonly SafetyFlag[] = [
  'prescribed_derm_treatment',
  'pregnancy_or_planning',
  'other_limits',
];

function chosenSafetyIds(answers: TestAnswers): string[] {
  const answer = answers[QUESTION_IDS.safetyFlags];
  return Array.isArray(answer) ? answer : [];
}

export function evaluateSafety(answers: TestAnswers): SafetyResult {
  const chosen = new Set(chosenSafetyIds(answers));

  const emergency = emergencyFlagSchema.options.filter((flag) => chosen.has(flag));
  const medicalNotes = safetyFlagSchema.options.filter(
    (flag) => NOTE_FLAGS.includes(flag) && chosen.has(flag),
  );

  if (emergency.length > 0) return { level: 'emergency', reasons: emergency, medicalNotes };

  const seeDoctor = safetyFlagSchema.options.filter(
    (flag) => SEE_DOCTOR_FLAGS.includes(flag) && chosen.has(flag),
  );
  if (seeDoctor.length > 0) return { level: 'see_doctor', reasons: seeDoctor, medicalNotes };

  return { level: 'none', reasons: [], medicalNotes };
}
