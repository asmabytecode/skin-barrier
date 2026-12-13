import type { ContentBundle, Mode } from '@/types';
import type { SafetyResult } from '../safety';
import type { ProfileFields, ProfileNote, Restrictions, TextBlockRef } from './types';

export type RuleContext = {
  readonly fields: ProfileFields;
  readonly safety: SafetyResult;
  readonly content: ContentBundle;
};

export type AnalysisDraft = {
  mode: Mode | null;
  restrictions: Restrictions;
  typeBlocks: TextBlockRef[];
  conditionBlocks: TextBlockRef[];
  notes: ProfileNote[];
  minorMode: boolean;
};

export type Priority = 1 | 2 | 3 | 4 | 5 | 6 | 7;

export type Rule = {
  readonly id: string;
  readonly priority: Priority;
  apply(context: RuleContext, draft: AnalysisDraft): void;
};

export function setModeIfFree(draft: AnalysisDraft, mode: Mode): void {
  if (draft.mode === null) draft.mode = mode;
}

export function addNote(draft: AnalysisDraft, note: ProfileNote): void {
  if (!draft.notes.includes(note)) draft.notes.push(note);
}
