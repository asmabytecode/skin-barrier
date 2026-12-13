import type { Rule } from '../ruleTypes';

export const preferences: Rule = {
  id: 'preferences',
  priority: 7,
  apply({ fields }, draft) {
    draft.restrictions.avoid = fields.avoid.filter((item) => item !== 'none');
  },
};
