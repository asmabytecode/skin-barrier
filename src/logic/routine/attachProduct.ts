import type { Frequency, Product, Routine, RoutineStep } from '@/types';

export function canAttach(routine: Routine, product: Pick<Product, 'id' | 'category'>): boolean {
  if (product.category === 'sunscreen' && routine.slot === 'pm') return false;
  return !routine.steps.some((step) => step.productId === product.id);
}

export function attachProduct(
  routine: Routine,
  product: Pick<Product, 'id' | 'category'>,
  stepId: string,
  frequency: Frequency,
): Routine {
  if (!canAttach(routine, product)) return routine;

  const free = routine.steps.find(
    (step) =>
      step.category === product.category && step.productId === undefined && step.status !== 'owned',
  );
  if (free) {
    return {
      ...routine,
      steps: routine.steps.map((step) =>
        step.id === free.id
          ? { ...step, productId: product.id, status: 'owned' as const, frequency }
          : step,
      ),
    };
  }
  const step: RoutineStep = {
    id: stepId,
    order: routine.steps.length,
    category: product.category,
    productId: product.id,
    status: 'owned',
    frequency,
  };
  return { ...routine, steps: [...routine.steps, step] };
}
