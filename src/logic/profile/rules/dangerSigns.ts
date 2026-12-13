import { setModeIfFree, type Rule } from '../ruleTypes';

export const dangerSigns: Rule = {
  id: 'danger_signs',
  priority: 1,
  apply({ safety }, draft) {
    if (safety.level === 'emergency') setModeIfFree(draft, 'emergency');
    if (safety.level === 'see_doctor') setModeIfFree(draft, 'see_doctor');
  },
};
