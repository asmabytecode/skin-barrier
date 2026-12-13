import type { Rule } from '../ruleTypes';

export const personalRestrictions: Rule = {
  id: 'personal_restrictions',
  priority: 2,
  apply({ fields, safety }, draft) {
    draft.restrictions.reactions = fields.reactions.filter(
      (reaction) => reaction !== 'none_noticed' && reaction !== 'unknown',
    );
    draft.restrictions.medicalNotes = [...safety.medicalNotes];
  },
};
