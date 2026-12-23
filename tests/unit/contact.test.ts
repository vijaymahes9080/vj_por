import { describe, expect, it, vi } from 'vitest';
import {
  CONTACT_COOLDOWN_MS,
  MIN_FILL_TIME_MS,
  contactSchema,
  dispatchContactMessage,
  isAllowedTerminalCommand,
} from '@/lib/validation';

const valid = {
  senderLabel: 'Engineering Team',
  replyChannel: 'team@company.example',
  purpose: 'AI / ML Engineering Opportunity',
  message: 'We would like to discuss a production AI and backend engineering role.',
  honeypot: '',
};

describe('Contact validation & safe terminal allowlist', () => {
  it('validates contact inputs strictly', () => {
    expect(contactSchema.safeParse(valid).success).toBe(true);
    expect(contactSchema.safeParse({ ...valid, replyChannel: 'bad', message: 'hi' }).success).toBe(
      false,
    );
  });

  it('ignores honeypot spam and enforces timing guards', async () => {
    const fetchMock = vi.fn();
    const spam = await dispatchContactMessage({
      values: { ...valid, honeypot: 'https://bot.example' },
      renderedAt: 0,
      lastSubmittedAt: 0,
      now: 10_000,
      fetchImpl: fetchMock as unknown as typeof fetch,
    });
    expect(spam.status).toBe('spam_ignored');
    expect(fetchMock).not.toHaveBeenCalled();

    const fast = await dispatchContactMessage({
      values: valid,
      renderedAt: 1000,
      lastSubmittedAt: 0,
      now: 1000 + MIN_FILL_TIME_MS - 10,
    });
    expect(fast.status).toBe('rate_limited');

    const cool = await dispatchContactMessage({
      values: valid,
      renderedAt: 0,
      lastSubmittedAt: 5000,
      now: 5000 + CONTACT_COOLDOWN_MS - 10,
    });
    expect(cool.status).toBe('rate_limited');
  });

  it('reports unconfigured honestly and blocks unsafe terminal commands', async () => {
    const out = await dispatchContactMessage({
      values: valid,
      endpoint: '',
      renderedAt: 0,
      lastSubmittedAt: 0,
      now: 10_000,
    });
    expect(out.status).toBe('unconfigured');
    expect(isAllowedTerminalCommand('help')).toBe(true);
    expect(isAllowedTerminalCommand('projects')).toBe(true);
    expect(isAllowedTerminalCommand('rm -rf /')).toBe(false);
    expect(isAllowedTerminalCommand('whoami')).toBe(false);
  });
});
