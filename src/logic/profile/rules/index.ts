import { barrierFirst } from './barrierFirst';
import { baseType } from './baseType';
import { currentConditions } from './currentConditions';
import { cycleDiary } from './cycleDiary';
import { dangerSigns } from './dangerSigns';
import { minorMode } from './minorMode';
import { personalRestrictions } from './personalRestrictions';
import { preferences } from './preferences';
import type { Rule } from '../ruleTypes';

const ALL_RULES: readonly Rule[] = [
  preferences,
  baseType,
  cycleDiary,
  currentConditions,
  barrierFirst,
  minorMode,
  personalRestrictions,
  dangerSigns,
];

export const RULES: readonly Rule[] = [...ALL_RULES].sort((a, b) => a.priority - b.priority);
