import { useMemo } from 'react';
import { useServices } from '@/lib/services';
import {
  dateAfter,
  DEFAULT_JOURNAL_CONFIG,
  isSuggestionSnoozed,
  journalFieldVisibility,
  suggestProfileUpdate,
  utcDate,
} from '@/logic/journal';
import { analyzeSavedProfile, answersFromProfile } from '@/logic/profile';
import { markStep, ROUTINE_IDS, setStepFrequency, setStepProduct } from '@/logic/routine';
import { QUESTION_IDS, SAFETY_MESSAGE_IDS } from '@/schemas';
import { useAppStore, useAppStoreApi } from '@/store';
import type { Frequency, JournalEntry, Routine, Slot } from '@/types';
import { localDate } from '../utils/today';

export type EntryPatch = Partial<
  Pick<JournalEntry, 'feeling' | 'symptoms' | 'note' | 'cyclePeriod' | 'shavingIrritation'>
>;

const CONDITION_QUESTIONS = [QUESTION_IDS.tightOily, QUESTION_IDS.newProduct, QUESTION_IDS.noticed];

export function useDiary() {
  const { content, clock, ids } = useServices();
  const store = useAppStoreApi();
  const profile = useAppStore((state) => state.profile);
  const routines = useAppStore((state) => state.routine);
  const logs = useAppStore((state) => state.routineLog);
  const products = useAppStore((state) => state.products);
  const journal = useAppStore((state) => state.journal);
  const scans = useAppStore((state) => state.scans);
  const settings = useAppStore((state) => state.settings);
  const testAnswers = useAppStore((state) => state.testDraft.answers);
  const bundle = content.bundle;
  const now = clock.now();

  const analysis = useMemo(
    () => (profile ? analyzeSavedProfile(profile, testAnswers, bundle) : null),
    [profile, testAnswers, bundle],
  );

  const sorted: Routine[] = useMemo(
    () =>
      (['am', 'pm'] as const).flatMap((slot) => {
        const routine = routines.find((item) => item.id === ROUTINE_IDS[slot]);
        return routine
          ? [{ ...routine, steps: [...routine.steps].sort((a, b) => a.order - b.order) }]
          : [];
      }),
    [routines],
  );

  const snoozed = isSuggestionSnoozed(settings.profileSuggestionSnoozedUntil, utcDate(now));
  const suggestion = snoozed ? null : suggestProfileUpdate(journal, profile, now);

  const entryOf = (date: string) => journal.find((entry) => entry.date === date) ?? null;

  const toggleStep = (date: string, slot: Slot, stepId: string, done: boolean) => {
    const entry = markStep(store.getState().routineLog, date, slot, stepId, done);
    store.getState().actions.routineLog.upsert(entry);
  };

  const saveEntry = (date: string, patch: EntryPatch) => {
    const { actions, journal: current } = store.getState();
    const existing = current.find((entry) => entry.date === date);
    if (existing) {
      actions.journal.update(existing.id, patch);
      return;
    }
    actions.journal.add({
      id: `journal-${ids.next()}`,
      date,
      symptoms: {},
      newProductIds: [],
      note: '',
      ...patch,
    });
  };

  const setProduct = (slot: Slot, stepId: string, productId: string | null) => {
    const { routine: all, actions } = store.getState();
    const routine = all.find((item) => item.id === ROUTINE_IDS[slot]);
    if (!routine) return;
    const previous = routine.steps.find((step) => step.id === stepId)?.productId;
    actions.routine.update(routine.id, {
      steps: setStepProduct(routine, stepId, productId).steps,
    });
    if (productId) actions.products.update(productId, { slot });
    const stillUsed = store
      .getState()
      .routine.some((item) => item.steps.some((step) => step.productId === previous));
    if (previous && !stillUsed) {
      actions.products.update(previous, { slot: undefined, frequency: undefined });
    }
  };

  const setFrequency = (slot: Slot, stepId: string, frequency: Frequency) => {
    const routine = store.getState().routine.find((item) => item.id === ROUTINE_IDS[slot]);
    if (!routine) return;
    store.getState().actions.routine.update(routine.id, {
      steps: setStepFrequency(routine, stepId, frequency).steps,
    });
  };

  const snoozeSuggestion = () =>
    store.getState().actions.settings.update({
      profileSuggestionSnoozedUntil: dateAfter(now, DEFAULT_JOURNAL_CONFIG.snoozeDays),
    });

  const startProfileUpdate = (): string | null => {
    if (!profile || !suggestion) return null;
    const answers = { ...store.getState().testDraft.answers, ...answersFromProfile(profile) };
    const suggested = new Set<string>(suggestion.conditions);
    const noticedNow = answers[QUESTION_IDS.noticed];
    const noticed = new Set(Array.isArray(noticedNow) ? noticedNow : []);
    const add = (id: string) => {
      noticed.delete('nothing');
      noticed.add(id);
    };
    if (suggested.has('breakouts')) add('breakouts');
    if (suggested.has('pigmentation')) add('pigmentation');
    if (suggested.has('aging_signs')) add('aging');
    if (suggested.has('combination')) add('mixed_areas');
    if (noticed.size > 0) answers[QUESTION_IDS.noticed] = [...noticed];
    if (suggested.has('reactive')) answers[QUESTION_IDS.newProduct] = 'strong_reaction';
    else if (suggested.has('sensitive')) answers[QUESTION_IDS.newProduct] = 'mild_reaction';
    if (suggested.has('dehydrated') && answers[QUESTION_IDS.tightOily] !== 'often') {
      answers[QUESTION_IDS.tightOily] = 'sometimes';
    }
    const stamp = new Date(now).toISOString();
    store.getState().actions.testDraft.set({
      answers,
      currentQuestionId: QUESTION_IDS.tightOily,
      startedAt: stamp,
      updatedAt: stamp,
    });
    return `/test?only=${CONDITION_QUESTIONS.join(',')}`;
  };

  return {
    profile,
    analysis,
    routines: sorted,
    logs,
    products,
    bundle,
    now,
    today: localDate(now),
    localHour: new Date(now).getHours(),
    visibility: journalFieldVisibility(profile, settings),
    suggestion,
    seeDoctorText:
      bundle.safetyMessages.find((item) => item.id === SAFETY_MESSAGE_IDS.seeDoctor)?.text ?? null,
    entryOf,
    toggleStep,
    saveEntry,
    setFrequency,
    setProduct,
    riskyProductIds: scans
      .filter((scan) => scan.status === 'personal_warnings')
      .map((scan) => scan.productSnapshot.id),
    snoozeSuggestion,
    startProfileUpdate,
  };
}
