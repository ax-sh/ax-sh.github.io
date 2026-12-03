import { afterEach, beforeEach, vi } from 'vitest';
import '@testing-library/jest-dom/vitest';

beforeEach(() => {
  vi.useFakeTimers();
  vi.setSystemTime(new Date('2024-01-15T12:00:00Z'));
});

afterEach(() => {
  vi.useRealTimers();
});
