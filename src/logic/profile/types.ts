import type {
  AvoidPref,
  BaseType,
  Condition,
  Mode,
  ReactionGroup,
  SafetyFlag,
  SkinProfile,
} from '@/types';

export type ProfileFields = Omit<
  SkinProfile,
  'id' | 'revision' | 'contradictions' | 'reactionIngredients' | 'createdAt' | 'updatedAt'
>;

export type ProfileIdentity = {
  id: string;
  revision: number;
  createdAt: string;
  reactionIngredients?: readonly string[];
};

export type TextBlockRef =
  | { kind: 'skin_type'; key: BaseType; contentId: string | null }
  | { kind: 'condition'; key: Condition; contentId: string | null };

export type ProfileNote = 'type_unsure_retest' | 'suggest_cycle_diary';

export type Restrictions = {
  reactions: ReactionGroup[];
  avoid: AvoidPref[];
  medicalNotes: SafetyFlag[];
};

export type ProfileAnalysis = {
  mode: Mode;
  restrictions: Restrictions;
  textBlocks: TextBlockRef[];
  notes: ProfileNote[];
  minorMode: boolean;
};
