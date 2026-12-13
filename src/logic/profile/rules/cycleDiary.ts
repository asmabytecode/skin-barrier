import { addNote, type Rule } from '../ruleTypes';

export const cycleDiary: Rule = {
  id: 'cycle_diary',
  priority: 4,
  apply({ fields }, draft) {
    if (fields.cycle.status === 'noticed') addNote(draft, 'suggest_cycle_diary');
  },
};
