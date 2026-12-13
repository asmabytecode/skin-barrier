import type {
  AvoidPref,
  NeedPriority,
  ProductCategory,
  ReactionGroup,
  Routine,
  RoutineStepInfo,
  SafetyFlag,
  Slot,
} from '@/types';

export type PersonalWarning =
  | { kind: 'reaction'; key: ReactionGroup }
  | { kind: 'avoid'; key: AvoidPref }
  | { kind: 'medical'; key: SafetyFlag };

export type RoutineNote = 'follow_doctor_scheme' | 'no_extra_steps';

export type BuiltRoutine = {
  routines: Routine[];
  notes: RoutineNote[];
};

export type StepExplanation = {
  timeOfUse: Slot;
  purposeId: string | null;
  componentsToLookFor: string[];
  personalWarnings: PersonalWarning[];
};

export type OptionalRejection =
  'mode' | 'medical' | 'minor' | 'restriction' | 'not_in_goals' | 'slot_taken';

export type ChosenOptional = { info: RoutineStepInfo; slot: Slot };
export type RejectedOptional = { info: RoutineStepInfo; reason: OptionalRejection };

export type ShoppingNeedItem = {
  id: string;
  category: ProductCategory;
  priority: NeedPriority;
  purposeId: string | null;
  componentsToLookFor: string[];
  personalWarnings: PersonalWarning[];
  reason?: OptionalRejection;
};
