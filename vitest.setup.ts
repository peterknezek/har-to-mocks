import { vi } from 'vitest';

// Mock update-notifier to prevent network calls that may hang
vi.mock('update-notifier', () => ({
  default: () => ({ notify: () => {} }),
}));
