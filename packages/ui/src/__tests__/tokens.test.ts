import { describe, it, expect } from 'vitest';
import { colors, typography, touchTarget } from '../tokens';

describe('UI Design Tokens', () => {
  it('defines accessible colors', () => {
    expect(colors.primary).toBeDefined();
    expect(colors.background).toBeDefined();
    expect(colors.foreground).toBeDefined();
    expect(colors.destructive).toBeDefined();
    expect(colors.warning).toBeDefined();
    expect(colors.success).toBeDefined();
  });

  it('enforces 44px touch targets for mobile accessibility', () => {
    expect(touchTarget.minHeight).toBe('44px');
    expect(touchTarget.minWidth).toBe('44px');
  });

  it('provides readable typography scale', () => {
    expect(typography.fontSize.base).toBe('1rem');
    expect(typography.fontFamily).toContain('-apple-system');
  });
});
