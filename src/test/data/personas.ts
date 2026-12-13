import type { ContentBundle, TestAnswers } from '@/types';

const OILY = { q_after_wash: 'all_shiny', q_pores: 'most_of_face', q_flaking: 'no' };
const NORMAL = { q_after_wash: 'comfortable', q_pores: 'barely_visible', q_flaking: 'no' };
const NOT_SURE = { q_after_wash: 'unsure', q_pores: 'unsure', q_flaking: 'no' };
const NO_STATE = { q_tight_oily: 'no', q_new_product: 'not_tried', q_noticed: ['dull_uneven'] };
const STABLE = { q_tight_oily: 'no', q_new_product: 'no_reaction', q_noticed: ['nothing'] };

export const PERSONAS: Record<
  'T1' | 'T2' | 'T3' | 'T4' | 'T5a' | 'T5b' | 'T6' | 'T7' | 'T8',
  TestAnswers
> = {
  T1: {
    ...OILY,
    ...NO_STATE,
    q_noticed: ['breakouts'],
    q3_goals: ['reduce_breakouts', 'reduce_oiliness'],
    q4_reactions: ['none_noticed'],
    q5_avoid: ['none'],
    q6_sex: 'male',
    q6_1_cycle: 'not_relevant',
    q7_products_count: 'none',
    q8_care_time: 'none',
    q10_age_band: '18_24',
  },
  T2: {
    ...OILY,
    q_tight_oily: 'sometimes',
    q_new_product: 'mild_reaction',
    q_noticed: ['breakouts'],
    q3_goals: ['reduce_breakouts', 'hydrate'],
    q4_reactions: ['acids'],
    q5_avoid: ['fragrance_essential_oils'],
    q6_sex: 'female',
    q6_1_cycle: 'pre_menstrual',
    q6_1_effects: ['more_breakouts'],
    q7_products_count: '3_4',
    q8_care_time: 'morning_evening',
    q10_age_band: '18_24',
  },
  T3: {
    ...OILY,
    q_flaking: 'often',
    ...STABLE,
    q3_goals: ['maintain_healthy'],
    q4_reactions: ['unknown'],
    q5_avoid: ['none'],
    q6_sex: 'other_or_undisclosed',
  },
  T4: {
    ...NORMAL,
    ...STABLE,
    q3_goals: ['maintain_healthy'],
    q4_reactions: ['none_noticed'],
    q5_avoid: ['none'],
    q6_1_cycle: 'declined',
    q7_products_count: '1_2',
    q8_care_time: 'morning_evening',
  },
  T5a: {
    ...OILY,
    ...NO_STATE,
    q_noticed: ['breakouts'],
    q9_safety_flags: ['painful_swelling_or_burning'],
  },
  T5b: {
    ...OILY,
    ...NO_STATE,
    q9_safety_flags: ['lip_or_tongue_swelling'],
  },
  T6: {
    ...NOT_SURE,
    ...NO_STATE,
    q_noticed: ['breakouts'],
    q3_goals: ['anti_aging', 'reduce_breakouts'],
    q10_age_band: 'under_18',
  },
  T7: {
    ...OILY,
    ...NO_STATE,
    q_new_product: 'mild_reaction',
    q3_goals: ['reduce_breakouts'],
    q4_reactions: ['none_noticed'],
    q5_avoid: ['fragrance_essential_oils'],
    q10_age_band: '25_34',
  },
  T8: {
    ...NORMAL,
    ...STABLE,
    q9_safety_flags: ['prescribed_derm_treatment', 'pregnancy_or_planning'],
  },
};

const META = { source: 'test fixture', reviewStatus: 'draft' as const };

export function profileContent({
  combinationText = false,
  texts = true,
}: { combinationText?: boolean; texts?: boolean } = {}): ContentBundle {
  const description = (value: string) => (texts ? value : null);
  const conditions = [
    'dehydrated',
    'sensitive',
    'reactive',
    'breakouts',
    'pigmentation',
    'aging_signs',
    'stable',
  ] as const;
  return {
    questionnaire: [],
    skinTypes: (['oily', 'dry', 'normal'] as const).map((baseType) => ({
      ...META,
      id: `type-${baseType}`,
      baseType,
      nameUk: `name ${baseType}`,
      description: description(`text ${baseType}`),
    })),
    conditions: [
      ...conditions.map((condition) => ({
        ...META,
        id: `condition-${condition}`,
        condition,
        nameUk: `name ${condition}`,
        description: description(`text ${condition}`),
      })),
      ...(combinationText
        ? [
            {
              ...META,
              id: 'condition-combination',
              condition: 'combination' as const,
              nameUk: 'name combination',
              description: 'text combination',
            },
          ]
        : []),
    ],
    recommendations: [],
    ingredientGroups: [],
    ingredients: [],
    compatRules: [],
    safetyMessages: [],
    productCategories: [],
    routineSteps: [],
    observationTemplates: [],
    chipCategories: [],
  };
}
