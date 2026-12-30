import { describe, expect, it } from 'vitest';

describe('Backend test environment', () => {
  it('executes a TypeScript assertion', () => {
    const actual: number = 1 + 1;

    expect(actual).toBe(2);
  });
});
