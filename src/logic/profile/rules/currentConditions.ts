import { conditionSchema } from '@/schemas';
import type { Rule } from '../ruleTypes';

export const currentConditions: Rule = {
  id: 'current_conditions',
  priority: 4,
  apply({ fields, content }, draft) {
    for (const condition of conditionSchema.options) {
      if (!fields.conditions.includes(condition)) continue;
      if (condition === 'reactive' && fields.conditions.includes('sensitive')) continue;
      const record = content.conditions.find((item) => item.condition === condition);
      const contentId = record && record.description !== null ? record.id : null;
      draft.conditionBlocks.push({ kind: 'condition', key: condition, contentId });
    }
  },
};
