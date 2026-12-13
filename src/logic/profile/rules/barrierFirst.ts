import { setModeIfFree, type Rule } from '../ruleTypes';

export const barrierFirst: Rule = {
  id: 'barrier_first',
  priority: 3,
  apply({ fields }, draft) {
    const needsBarrier =
      fields.conditions.includes('reactive') || fields.conditions.includes('sensitive');
    if (needsBarrier) setModeIfFree(draft, 'barrier_first');
  },
};
