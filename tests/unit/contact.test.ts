import { describe, expect, it, vi } from 'vitest';
import {
  CONTACT_COOLDOWN_MS,
  MIN_FILL_TIME_MS,
  submitContactForm,
  validateContactInput,
} from '@/lib/contact';

const validPayload = {
  senderLabel: 'Engineering Team',
  replyChannel: 'hiring@company.example',
  subject: 'AI / ML Engineering Role',
  message: 'We are hiring an engineer to build reliable retrieval pipelines and backend APIs.',
  website: '',
};

describe('contact validation & submission guards', () => {
  it('accepts valid payload and rejects malformed contact channel or short message', () => {
    expect(validateContactInput(validPayload).success).toBe(true);

    const invalid = validateContactInput({
      ...validPayload,
      replyChannel: 'not-an-email',
      message: 'too short',
    });
    expect(invalid.success).toBe(false);
    expect(invalid.fieldErrors.replyChannel).toBeDefined();
    expect(invalid.fieldErrors.message).toBeDefined();
  });

  it('silently ignores honeypot spam submissions without network calls', async () => {
    const fetchMock = vi.fn();
    const outcome = await submitContactForm({
      values: { ...validPayload, website: 'https://spam.example' },
      endpoint: 'https://form.example/submit',
      renderedAt: 1000,
      lastSubmittedAt: 0,
      now: 10_000,
      fetchImpl: fetchMock as unknown as typeof fetch,
    });

    expect(outcome.status).toBe('spam_ignored');
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it('enforces minimum fill time and cooldown throttling', async () => {
    const tooFast = await submitContactForm({
      values: validPayload,
      renderedAt: 1000,
      lastSubmittedAt: 0,
      now: 1000 + MIN_FILL_TIME_MS - 100,
    });
    expect(tooFast.status).toBe('rate_limited');

    const cooldown = await submitContactForm({
      values: validPayload,
      renderedAt: 0,
      lastSubmittedAt: 5000,
      now: 5000 + CONTACT_COOLDOWN_MS - 100,
    });
    expect(cooldown.status).toBe('rate_limited');
  });

  it('returns transparent unconfigured notice when no endpoint is set', async () => {
    const outcome = await submitContactForm({
      values: validPayload,
      endpoint: '',
      renderedAt: 0,
      lastSubmittedAt: 0,
      now: 10_000,
    });
    expect(outcome.status).toBe('unconfigured');
    expect(outcome.message).toContain('NEXT_PUBLIC_CONTACT_ENDPOINT');
  });

  it('rejects non-HTTPS endpoints and posts cleanly to valid HTTPS endpoint', async () => {
    const httpOutcome = await submitContactForm({
      values: validPayload,
      endpoint: 'http://insecure.example/form',
      renderedAt: 0,
      lastSubmittedAt: 0,
      now: 10_000,
    });
    expect(httpOutcome.status).toBe('error');

    const okFetch = vi.fn().mockResolvedValue({ ok: true, status: 200 });
    const sent = await submitContactForm({
      values: validPayload,
      endpoint: 'https://forms.example/endpoint',
      renderedAt: 0,
      lastSubmittedAt: 0,
      now: 10_000,
      fetchImpl: okFetch as unknown as typeof fetch,
    });
    expect(sent.status).toBe('sent');
    expect(okFetch).toHaveBeenCalledTimes(1);
  });
});
