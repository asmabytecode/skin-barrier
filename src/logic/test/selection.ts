import type { Question, TestAnswers } from '@/types';
import { getVisibleOptions, getVisibleQuestions, selectedOptionIds } from './visibility';

type Answer = TestAnswers[string];

export function otherTextKey(questionId: string, optionId: string): string {
  return `${questionId}:${optionId}:text`;
}

export function applySelection(
  question: Question,
  current: Answer | undefined,
  optionId: string,
): Answer {
  const option = question.options.find((o) => o.id === optionId);
  const chosen = selectedOptionIds(current);
  if (!option) return question.type === 'multi' ? [...chosen] : (chosen[0] ?? '');
  if (question.type !== 'multi') return optionId;

  if (chosen.includes(optionId)) return chosen.filter((id) => id !== optionId);
  if (option.exclusive) return [optionId];
  const exclusiveIds = new Set(question.options.filter((o) => o.exclusive).map((o) => o.id));
  return [...chosen.filter((id) => !exclusiveIds.has(id)), optionId];
}

export function pruneHiddenAnswers(
  questions: readonly Question[],
  answers: TestAnswers,
): TestAnswers {
  const visibleIds = new Set(getVisibleQuestions(questions, answers).map((q) => q.id));
  const known = new Map(questions.map((q) => [q.id, q]));
  const result: TestAnswers = {};
  const textKeys = new Map<string, string>();
  for (const question of questions) {
    for (const option of question.options) {
      if (option.hasText) textKeys.set(otherTextKey(question.id, option.id), question.id);
    }
  }

  for (const [key, value] of Object.entries(answers)) {
    const owner = known.get(key);
    if (owner) {
      if (!visibleIds.has(key)) continue;
      const hidden = new Set(
        owner.options
          .map((option) => option.id)
          .filter((id) => !getVisibleOptions(owner, answers).some((option) => option.id === id)),
      );
      if (Array.isArray(value)) result[key] = value.filter((id) => !hidden.has(id));
      else if (!hidden.has(value)) result[key] = value;
      continue;
    }
    const textOwner = textKeys.get(key);
    if (textOwner === undefined) {
      result[key] = value;
      continue;
    }
    const selected = selectedOptionIds(answers[textOwner]);
    const optionId = key.slice(textOwner.length + 1, key.length - ':text'.length);
    if (visibleIds.has(textOwner) && selected.includes(optionId)) result[key] = value;
  }
  return result;
}
