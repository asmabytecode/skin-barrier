import type {
  CareSetup,
  JournalEntry,
  PersistedState,
  Product,
  Routine,
  RoutineLog,
  ScanResult,
  Settings,
  ShoppingNeed,
  SkinProfile,
  TestDraft,
} from '@/schemas';

export type PersistenceStatus =
  | { readonly kind: 'ok' }
  | { readonly kind: 'memory_only'; readonly reason: 'unavailable' | 'quota' | 'unknown' }
  | { readonly kind: 'corrupt'; readonly rawCopy: string };

export type Collection<T extends { id: string }> = {
  set(items: T[]): void;
  add(item: T): void;
  update(id: string, patch: Partial<Omit<T, 'id'>>): void;
  remove(id: string): void;
};

export type AppActions = {
  onboarding: { set(patch: Partial<PersistedState['onboarding']>): void; complete(): void };
  testDraft: {
    set(draft: TestDraft): void;
    update(patch: Partial<TestDraft>): void;
    clear(): void;
  };
  profile: {
    set(profile: SkinProfile): void;
    update(patch: Partial<SkinProfile>): void;
    remove(): void;
  };
  careSetup: { set(setup: CareSetup): void; update(patch: Partial<CareSetup>): void };
  routine: Collection<Routine>;
  routineLog: {
    set(entries: RoutineLog[]): void;
    upsert(entry: RoutineLog): void;
    remove(date: string, slot: RoutineLog['slot']): void;
  };
  products: Collection<Product>;
  scans: Collection<ScanResult>;
  journal: Collection<JournalEntry>;
  needs: Collection<ShoppingNeed> & {
    upsert(item: ShoppingNeed): void;
  };
  settings: { set(settings: Settings): void; update(patch: Partial<Settings>): void };
  resetAll(): void;
  replaceAll(data: PersistedState): void;
  discardCorruptedData(): void;
};

export type AppState = PersistedState & {
  persistence: PersistenceStatus;
  actions: AppActions;
};
