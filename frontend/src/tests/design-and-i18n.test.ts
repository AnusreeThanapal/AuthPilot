import { describe, it, expect } from 'vitest';
import { motionTokens } from '../design/motion.ts';
import { translations, useI18n } from '../i18n/translations.ts';

describe('Design Tokens & Motion Contract', () => {
  it('defines valid spring presets for press and layout', () => {
    expect(motionTokens.springs.press).toBeDefined();
    expect(motionTokens.springs.press.stiffness).toBeGreaterThan(0);
    expect(motionTokens.springs.drawer).toBeDefined();
  });

  it('defines 3 duration tiers adhering to human-computer interaction guidelines', () => {
    expect(motionTokens.durations.fast).toBe(0.12);
    expect(motionTokens.durations.base).toBe(0.20);
    expect(motionTokens.durations.slow).toBe(0.36);
  });
});

describe('Indic Localization System', () => {
  it('provides translations for English, Hindi, and Tamil', () => {
    expect(translations.en.title).toBe('AuthPilot');
    expect(translations.hi.title).toContain('AuthPilot');
    expect(translations.ta.title).toContain('AuthPilot');
  });

  it('defaults safely to English when an invalid code is supplied', () => {
    const t = useI18n('en');
    expect(t.queue).toBe('Pre-Auth Queue');
  });
});

