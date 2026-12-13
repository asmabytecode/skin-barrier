import type {
  CompatibilityRule,
  CompatStatus,
  Condition,
  Ingredient,
  IngredientGroup,
  ReactionGroup,
  Slot,
} from '@/schemas';

export type CompatSubject = {
  kind: 'ingredient' | 'group';
  id: string;
  slots?: readonly Slot[];
};

export type CompatProfile = {
  conditions: readonly Condition[];
  reactions: readonly ReactionGroup[];
};

export type CompatContext = {
  slot?: Slot | null;
  profile?: CompatProfile | null;
};

export type CompatContent = {
  readonly ingredients: readonly Ingredient[];
  readonly ingredientGroups: readonly IngredientGroup[];
  readonly compatRules: readonly CompatibilityRule[];
};

export type CompatReason =
  'rule_caution' | 'rule_escalated' | 'rule_info' | 'no_rule' | 'other_slots' | 'unknown_subject';

export type ConditionNote = {
  kind: 'condition' | 'reaction';
  value: Condition | ReactionGroup;
};

export type CompatResult = {
  status: CompatStatus;
  reason: CompatReason;
  a: CompatSubject;
  b: CompatSubject;
  ruleId: string | null;
  explanation: string | null;
  timingAdvice: string | null;
  conditionNotes: ConditionNote[];
  unknownSubjects: CompatSubject[];
  source: string | null;
  reviewStatus: CompatibilityRule['reviewStatus'] | null;
};
