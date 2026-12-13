export type UpdateNotifier = {
  readonly subscribe: (listener: () => void) => () => void;
  readonly getSnapshot: () => boolean;
  readonly markReady: (apply: () => void) => void;
  readonly apply: () => void;
  readonly dismiss: () => void;
};

export function createUpdateNotifier(): UpdateNotifier {
  let visible = false;
  let applyUpdate: (() => void) | null = null;
  const listeners = new Set<() => void>();

  const set = (next: boolean) => {
    if (visible === next) return;
    visible = next;
    listeners.forEach((listener) => listener());
  };

  return {
    subscribe(listener) {
      listeners.add(listener);
      return () => {
        listeners.delete(listener);
      };
    },
    getSnapshot: () => visible,
    markReady(apply) {
      applyUpdate = apply;
      set(true);
    },
    apply() {
      applyUpdate?.();
      set(false);
    },
    dismiss() {
      set(false);
    },
  };
}
