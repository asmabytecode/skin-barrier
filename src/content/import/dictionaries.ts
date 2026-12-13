import type { Dictionaries } from './importSheets';

type RawOption = { id: string; label?: string };
type RawQuestion = { id: string; options?: RawOption[] };
type RawCondition = { condition: string; nameUk: string | null };

const NOT_A_REACTION = new Set(['none_noticed', 'unknown']);

export function buildDictionaries(questionnaire: unknown, conditions: unknown): Dictionaries {
  const questions = (questionnaire as { items?: RawQuestion[] }).items ?? [];
  const states = (conditions as { items?: RawCondition[] }).items ?? [];
  const options = (id: string) => questions.find((question) => question.id === id)?.options ?? [];
  const labels = (option: RawOption) => (option.label ? [option.label] : []);

  return {
    conditions: states.map((state) => ({
      id: state.condition,
      labels: state.nameUk ? [state.nameUk] : [],
    })),
    goals: options('q3_goals').map((option) => ({ id: option.id, labels: labels(option) })),
    reactions: options('q4_reactions')
      .filter((option) => !NOT_A_REACTION.has(option.id))
      .map((option) => ({ id: option.id, labels: labels(option) })),
  };
}
