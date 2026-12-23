import { z } from 'zod';

export const CONTACT_COOLDOWN_MS = 10_000;
export const MIN_FILL_TIME_MS = 2_000;

export const contactSchema = z.object({
  senderLabel: z
    .string()
    .trim()
    .max(80, 'Keep the label under 80 characters.')
    .optional()
    .default(''),
  replyChannel: z
    .string()
    .trim()
    .min(1, 'Provide a work email or contact handle so I can reply.')
    .max(120, 'Keep the contact field under 120 characters.')
    .refine(
      (val) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val) || /^https:\/\/[^\s]+$/i.test(val),
      'Enter a valid email address or https:// profile link.',
    ),
  subject: z
    .string()
    .trim()
    .min(2, 'Select a topic for your inquiry.')
    .max(120, 'Keep the subject under 120 characters.'),
  message: z
    .string()
    .trim()
    .min(20, 'Please share at least 20 characters about the problem or role.')
    .max(2000, 'Please keep the message under 2,000 characters.'),
  website: z.string().optional().default(''),
});

export type ContactFormValues = z.infer<typeof contactSchema>;

export interface ContactValidationResult {
  success: boolean;
  data?: ContactFormValues;
  fieldErrors: Partial<Record<keyof ContactFormValues, string>>;
}

export function validateContactInput(input: unknown): ContactValidationResult {
  const parsed = contactSchema.safeParse(input);
  if (parsed.success) {
    return { success: true, data: parsed.data, fieldErrors: {} };
  }
  const fieldErrors: Partial<Record<keyof ContactFormValues, string>> = {};
  for (const issue of parsed.error.issues) {
    const key = issue.path[0] as keyof ContactFormValues | undefined;
    if (key && !fieldErrors[key]) {
      fieldErrors[key] = issue.message;
    }
  }
  return { success: false, fieldErrors };
}

export type ContactSubmitOutcome =
  | { status: 'sent'; message: string }
  | { status: 'spam_ignored'; message: string }
  | { status: 'rate_limited'; message: string }
  | { status: 'unconfigured'; message: string }
  | { status: 'error'; message: string };

export interface SubmitContactOptions {
  values: ContactFormValues;
  endpoint?: string;
  renderedAt: number;
  lastSubmittedAt: number;
  now?: number;
  fetchImpl?: typeof fetch;
}

export async function submitContactForm({
  values,
  endpoint,
  renderedAt,
  lastSubmittedAt,
  now = Date.now(),
  fetchImpl = fetch,
}: SubmitContactOptions): Promise<ContactSubmitOutcome> {
  // Honeypot trap: silently accept without forwarding network traffic.
  if (values.website.trim().length > 0) {
    return {
      status: 'spam_ignored',
      message: 'Thanks — your submission has been recorded.',
    };
  }

  // Timing guard catches instant automated form posts without puzzle CAPTCHAs.
  if (renderedAt > 0 && now - renderedAt < MIN_FILL_TIME_MS) {
    return {
      status: 'rate_limited',
      message: 'Please take a brief moment to review your message before submitting.',
    };
  }

  if (lastSubmittedAt > 0 && now - lastSubmittedAt < CONTACT_COOLDOWN_MS) {
    return {
      status: 'rate_limited',
      message: 'Please wait a few seconds before sending another message.',
    };
  }

  const trimmedEndpoint = endpoint?.trim() ?? '';
  if (!trimmedEndpoint) {
    return {
      status: 'unconfigured',
      message:
        'Validation passed. No external form endpoint is configured yet — set NEXT_PUBLIC_CONTACT_ENDPOINT (HTTPS) during deployment to enable live delivery.',
    };
  }

  let parsedEndpoint: URL;
  try {
    parsedEndpoint = new URL(trimmedEndpoint);
    if (parsedEndpoint.protocol !== 'https:') {
      throw new Error('Only HTTPS endpoints are accepted.');
    }
  } catch {
    return {
      status: 'error',
      message: 'Configured contact endpoint is invalid. Please use a valid HTTPS URL.',
    };
  }

  try {
    const response = await fetchImpl(parsedEndpoint.toString(), {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify({
        senderLabel: values.senderLabel || 'Anonymous inquiry',
        replyChannel: values.replyChannel,
        subject: values.subject,
        message: values.message,
        source: 'privacy-safe-portfolio',
      }),
    });

    if (!response.ok) {
      return {
        status: 'error',
        message: `Delivery failed (HTTP ${response.status}). Please retry in a moment.`,
      };
    }

    return {
      status: 'sent',
      message: 'Message delivered securely. Thank you for reaching out.',
    };
  } catch {
    return {
      status: 'error',
      message: 'Network error while sending the message. Check your connection and try again.',
    };
  }
}
