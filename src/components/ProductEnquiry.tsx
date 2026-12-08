import { useId, useMemo, useState } from 'react';
import { buildEnquiryMessage, buildWhatsAppHref, normaliseWhatsAppNumber } from '@lib/whatsapp';

interface ColourOption {
  readonly name: string;
  readonly hex: string;
}

interface Props {
  productName: string;
  collectionName: string;
  sizes: readonly string[];
  colours: readonly ColourOption[];
  /** Configured WhatsApp number (digits only) or null/empty when pending. */
  whatsappNumber: string | null;
}

function Swatch({ selected }: { selected: boolean }) {
  return (
    <svg
      className="absolute -right-1 -top-1 h-4 w-4"
      viewBox="0 0 16 16"
      aria-hidden="true"
      focusable="false"
    >
      <circle
        cx="8"
        cy="8"
        r="7"
        fill="var(--color-paper)"
        stroke="var(--color-ink)"
        strokeWidth="1"
      />
      <path
        d="M4.5 8.2l2.2 2.1 4.8-4.8"
        fill="none"
        stroke="var(--color-ink)"
        strokeWidth="1.25"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function ProductEnquiry({
  productName,
  collectionName,
  sizes,
  colours,
  whatsappNumber,
}: Props) {
  const [size, setSize] = useState<string | null>(sizes.length === 1 ? (sizes[0] ?? null) : null);
  const [colour, setColour] = useState<string | null>(
    colours.length === 1 ? (colours[0]?.name ?? null) : null,
  );
  const id = useId();
  const sizeGroupId = `${id}-size`;
  const colourGroupId = `${id}-colour`;
  const helpId = `${id}-help`;

  const number = useMemo(() => normaliseWhatsAppNumber(whatsappNumber), [whatsappNumber]);

  const message = useMemo(
    () =>
      buildEnquiryMessage({
        productName,
        collectionName,
        size,
        colour,
      }),
    [collectionName, colour, productName, size],
  );

  const href = useMemo(
    () => (number ? buildWhatsAppHref(number, message) : null),
    [message, number],
  );

  const hasOptions = sizes.length > 0 || colours.length > 0;
  const selectionSummary = [size ? `Size ${size}` : null, colour ? `Colour ${colour}` : null]
    .filter(Boolean)
    .join(' · ');

  return (
    <section className="border-t border-border pt-8" aria-labelledby={`${id}-heading`}>
      <p className="eyebrow" id={`${id}-heading`}>
        Enquire about this piece
      </p>
      <p className="mt-4 max-w-[42ch] text-sm leading-relaxed text-ink/70" id={helpId}>
        Select your preferred options, then send an enquiry by WhatsApp. No payment is taken on this
        site.
      </p>

      {sizes.length > 0 && (
        <fieldset className="mt-8" aria-describedby={helpId}>
          <legend
            id={sizeGroupId}
            className="text-[0.6875rem] uppercase tracking-[0.18em] text-ink/70"
          >
            Size
          </legend>
          <div
            className="mt-3 flex flex-wrap gap-2"
            role="radiogroup"
            aria-labelledby={sizeGroupId}
          >
            {sizes.map((option, index) => {
              const selected = size === option;
              return (
                <button
                  key={option}
                  type="button"
                  role="radio"
                  aria-checked={selected}
                  onClick={() => setSize(option)}
                  onKeyDown={(event) => {
                    if (event.key === 'ArrowRight' || event.key === 'ArrowDown') {
                      event.preventDefault();
                      const next = sizes[(index + 1) % sizes.length];
                      if (next) setSize(next);
                    } else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') {
                      event.preventDefault();
                      const prev = sizes[(index - 1 + sizes.length) % sizes.length];
                      if (prev) setSize(prev);
                    }
                  }}
                  className={[
                    'min-h-11 min-w-11 border px-4 text-[0.6875rem] uppercase tracking-[0.14em] transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-champagne-deep',
                    selected
                      ? 'border-ink bg-ink text-paper'
                      : 'border-border text-ink hover:border-border-strong hover:bg-stone/40',
                  ].join(' ')}
                >
                  {option}
                </button>
              );
            })}
          </div>
        </fieldset>
      )}

      {colours.length > 0 && (
        <fieldset className="mt-8" aria-describedby={helpId}>
          <legend
            id={colourGroupId}
            className="text-[0.6875rem] uppercase tracking-[0.18em] text-ink/70"
          >
            Colour
          </legend>
          <div
            className="mt-3 flex flex-wrap gap-4"
            role="radiogroup"
            aria-labelledby={colourGroupId}
          >
            {colours.map((option, index) => {
              const selected = colour === option.name;
              return (
                <button
                  key={option.name}
                  type="button"
                  role="radio"
                  aria-checked={selected}
                  aria-label={option.name}
                  onClick={() => setColour(option.name)}
                  onKeyDown={(event) => {
                    if (event.key === 'ArrowRight' || event.key === 'ArrowDown') {
                      event.preventDefault();
                      const next = colours[(index + 1) % colours.length];
                      if (next) setColour(next.name);
                    } else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') {
                      event.preventDefault();
                      const prev = colours[(index - 1 + colours.length) % colours.length];
                      if (prev) setColour(prev.name);
                    }
                  }}
                  className="group flex flex-col items-center gap-2 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-champagne-deep"
                >
                  <span
                    className={[
                      'relative h-10 w-10 rounded-full border transition-transform duration-150 group-hover:scale-[1.03]',
                      selected ? 'border-ink' : 'border-border-strong',
                    ].join(' ')}
                    style={{ backgroundColor: option.hex }}
                    aria-hidden="true"
                  >
                    {selected && <Swatch selected={selected} />}
                  </span>
                  <span
                    className={[
                      'text-[0.625rem] uppercase tracking-[0.14em]',
                      selected ? 'text-ink' : 'text-ink/65',
                    ].join(' ')}
                  >
                    {option.name}
                  </span>
                </button>
              );
            })}
          </div>
        </fieldset>
      )}

      <div className="mt-8 border border-border bg-surface-raised/50 p-4" aria-live="polite">
        <p className="text-[0.625rem] uppercase tracking-[0.18em] text-ink/65">Enquiry message</p>
        <p className="mt-2 text-sm leading-relaxed text-ink/80">{message}</p>
        {hasOptions && !selectionSummary && (
          <p className="mt-2 text-xs leading-relaxed text-ink/65">
            You can send the enquiry as it is, or select options first.
          </p>
        )}
      </div>

      <div className="mt-6 flex flex-col items-start gap-3">
        {href ? (
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center justify-center bg-ink px-7 py-3 text-[0.7rem] uppercase tracking-[0.14em] text-paper transition-[background-color,transform] duration-150 hover:bg-charcoal focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-champagne-deep active:translate-y-px"
          >
            Enquire via WhatsApp
          </a>
        ) : (
          <span
            role="link"
            aria-disabled="true"
            aria-label="Enquire via WhatsApp — WhatsApp number pending configuration"
            title="WhatsApp number pending configuration"
            className="inline-flex min-h-11 cursor-not-allowed items-center justify-center bg-ink/35 px-7 py-3 text-[0.7rem] uppercase tracking-[0.14em] text-paper/65"
          >
            Enquire via WhatsApp
          </span>
        )}

        {!href && (
          <p className="max-w-[44ch] text-xs leading-relaxed text-ink/65">
            WhatsApp enquiries are not configured yet. Add{' '}
            <code className="font-mono text-[0.95em]">PUBLIC_WHATSAPP_NUMBER</code> to the
            environment to enable this button.
          </p>
        )}
      </div>
    </section>
  );
}
