import type { Rule } from '../ruleTypes';

export const minorMode: Rule = {
  id: 'minor_mode',
  priority: 2,
  apply({ fields }, draft) {
    draft.minorMode = fields.ageBand === 'under_18';
  },
};
