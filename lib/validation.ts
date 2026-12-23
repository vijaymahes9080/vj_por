import { z } from 'zod';

export const CONTACT_COOLDOWN_MS = 10_000;
export const MIN_FILL_TIME_MS = 2_000;

export const contactSchema = z.object({
  senderLabel: z
    .string()
    .trim()
    .max(80, 'Keep the label under 80 characters.')
    .optional(),
  replyChannel: z
    .string()
    .trim()
    .min(1, 'Provide a work email or https:// contact URL.')
    .max(120, 'Keep the contact field under 120 characters.')
    .refine(
      (val) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val) || /^https:\/\/[^\s]+$/i.test(val),
      'Enter a valid email address or https:// profile link.',
    ),
  purpose: z
    .string()
    .trim()
    .min(2, 'Choose an inquiry purpose.')
    .max(120, 'Keep the purpose under 120 characters.'),
  message: z
    .string()
    .trim()
    .min(20, 'Share at least 20 characters so I have context to respond.')
    .max(2000, 'Please keep the message under 2,000 characters.'),
  honeypot: z.string().optional(),
});

export type ContactInput = z.infer<typeof contactSchema>;

export type ContactOutcome =
  | { status: 'sent'; message: string }
  | { status: 'spam_ignored'; message: string }
  | { status: 'rate_limited'; message: string }
  | { status: 'unconfigured'; message: string }
  | { status: 'error'; message: string };

export async function dispatchContactMessage({
  values,
  endpoint,
  renderedAt,
  lastSubmittedAt,
  now = Date.now(),
  fetchImpl = fetch,
}: {
  values: ContactInput;
  endpoint?: string;
  renderedAt: number;
  lastSubmittedAt: number;
  now?: number;
  fetchImpl?: typeof fetch;
}): Promise<ContactOutcome> {
  if ((values.honeypot ?? '').trim().length > 0) {
    return {
      status: 'spam_ignored',
      message: 'Transmission logged.',
    };
  }

  if (renderedAt > 0 && now - renderedAt < MIN_FILL_TIME_MS) {
    return {
      status: 'rate_limited',
      message: 'Brief pause detected. Review your message and submit again.',
    };
  }

  if (lastSubmittedAt > 0 && now - lastSubmittedAt < CONTACT_COOLDOWN_MS) {
    return {
      status: 'rate_limited',
      message: 'Rate limit active. Wait a few seconds before sending again.',
    };
  }

  const trimmed = endpoint?.trim() ?? '';
  if (!trimmed) {
    return {
      status: 'unconfigured',
      message:
        'Payload validated locally. Contact endpoint is disabled by default—set NEXT_PUBLIC_CONTACT_ENDPOINT (HTTPS) in deployment variables to enable live delivery.',
    };
  }

  let parsed: URL;
  try {
    parsed = new URL(trimmed);
    if (parsed.protocol !== 'https:') throw new Error('HTTPS required');
  } catch {
    return {
      status: 'error',
      message: 'Configured endpoint is invalid. Provide a valid HTTPS URL.',
    };
  }

  try {
    const res = await fetchImpl(parsed.toString(), {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify({
        senderLabel: values.senderLabel || 'Anonymous',
        replyChannel: values.replyChannel,
        purpose: values.purpose,
        message: values.message,
        source: 'intelligence-lab-portfolio',
      }),
    });
    if (!res.ok) {
      return {
        status: 'error',
        message: `Endpoint returned HTTP ${res.status}. Retry momentarily.`,
      };
    }
    return {
      status: 'sent',
      message: 'Message transmitted successfully. Thank you for reaching out.',
    };
  } catch {
    return {
      status: 'error',
      message: 'Network failure during transmission. Check connection and retry.',
    };
  }
}

let guardRenderedAt = 0;
let guardLastSubmittedAt = 0;

export function markContactFormMounted(): void {
  guardRenderedAt = Date.now();
}

export async function submitContactWithGuards(
  values: ContactInput,
  endpoint?: string,
): Promise<ContactOutcome> {
  const outcome = await dispatchContactMessage({
    values,
    endpoint,
    renderedAt: guardRenderedAt,
    lastSubmittedAt: guardLastSubmittedAt,
  });
  if (outcome.status === 'sent' || outcome.status === 'spam_ignored' || outcome.status === 'unconfigured') {
    guardLastSubmittedAt = Date.now();
  }
  return outcome;
}

export const TERMINAL_COMMANDS = [
  'help',
  'about',
  'skills',
  'projects',
  'architecture',
  'lab',
  'contact',
  'clear',
] as const;

export type TerminalCommand = (typeof TERMINAL_COMMANDS)[number];

export function isAllowedTerminalCommand(cmd: string): cmd is TerminalCommand {
  return (TERMINAL_COMMANDS as readonly string[]).includes(cmd.trim().toLowerCase());
}
