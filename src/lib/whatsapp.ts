// SÉLVANI — WhatsApp enquiry helper
//
// The WhatsApp business number is PENDING client configuration. This module
// never invents a number: when PUBLIC_WHATSAPP_NUMBER is unset or invalid,
// whatsAppHref() returns null and the UI must render a clearly disabled
// placeholder instead of a fake link.
//
// Set PUBLIC_WHATSAPP_NUMBER (country code + subscriber number, digits only,
// e.g. 447700900000) in .env once the client provides it.

const FALLBACK_MESSAGE = 'Hello SÉLVANI — I would like to enquire about a piece.';

const MAX_MESSAGE_LENGTH = 600;

const MIN_DIGITS = 8;
const MAX_DIGITS = 15; // E.164 maximum

/** Normalise a configured number to bare digits, or null when unusable. */
export function normaliseWhatsAppNumber(value: string | null | undefined): string | null {
  if (!value) return null;
  const digits = value.replace(/\D/g, '');
  return digits.length >= MIN_DIGITS && digits.length <= MAX_DIGITS ? digits : null;
}

/** Configured enquiry number, or null while it is pending. */
export function getWhatsAppNumber(): string | null {
  const raw = (import.meta.env as { PUBLIC_WHATSAPP_NUMBER?: string } | undefined)
    ?.PUBLIC_WHATSAPP_NUMBER;
  return normaliseWhatsAppNumber(raw);
}

export function isWhatsAppConfigured(): boolean {
  return getWhatsAppNumber() !== null;
}

export interface EnquiryContext {
  readonly productName?: string | null;
  readonly collectionName?: string | null;
  readonly size?: string | null;
  readonly colour?: string | null;
  readonly note?: string | null;
}

/** Build a WhatsApp enquiry message, including selected options when present. */
export function buildEnquiryMessage(context: EnquiryContext = {}): string {
  const { productName, collectionName, size, colour, note } = context;
  const lines: string[] = [];

  if (productName) {
    const collection = collectionName ? ` (${collectionName})` : '';
    lines.push(`Hello SÉLVANI — I would like to enquire about ${productName}${collection}.`);
  } else if (collectionName) {
    lines.push(`Hello SÉLVANI — I would like to enquire about the ${collectionName} collection.`);
  } else {
    lines.push(FALLBACK_MESSAGE);
  }

  const options = [size ? `Size ${size}` : null, colour ? `Colour ${colour}` : null].filter(
    (value): value is string => Boolean(value),
  );
  if (options.length) lines.push(`${options.join(' · ')}.`);

  if (note) {
    const trimmed = note.trim();
    if (trimmed) lines.push(trimmed);
  }

  const message = lines.join(' ');
  if (message.length <= MAX_MESSAGE_LENGTH) return message;
  return `${message.slice(0, MAX_MESSAGE_LENGTH - 1)}…`;
}

/** wa.me link with a pre-filled message, or null when no number is configured. */
export function buildWhatsAppHref(number: string, message: string): string | null {
  const normalised = normaliseWhatsAppNumber(number);
  if (!normalised) return null;
  return `https://wa.me/${normalised}?text=${encodeURIComponent(message)}`;
}

/** wa.me link with a pre-filled message, or null when no number is configured. */
export function whatsAppHref(message: string = FALLBACK_MESSAGE): string | null {
  const number = getWhatsAppNumber();
  if (!number) return null;
  return buildWhatsAppHref(number, message);
}
