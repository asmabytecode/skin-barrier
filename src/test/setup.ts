import '@testing-library/jest-dom/vitest';
import { cleanup, configure } from '@testing-library/react';
import { afterEach } from 'vitest';

afterEach(() => {
  cleanup();
});

configure({ asyncUtilTimeout: 5000 });

if (typeof URL.createObjectURL !== 'function') {
  let counter = 0;
  URL.createObjectURL = () => `blob:test-${(counter += 1)}`;
  URL.revokeObjectURL = () => undefined;
}
