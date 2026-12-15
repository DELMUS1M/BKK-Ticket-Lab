import { useMemo, useState } from 'react';
import {
  ArrowLeft,
  Check,
  Copy,
  CreditCard,
  Lock,
  MessageCircle,
  ShieldCheck,
} from 'lucide-react';
import type { CopyDict } from '../lib/i18n';
import {
  buildInquiryMessage,
  formatPrice,
  getWhatsAppUrl,
  getXProfileUrl,
} from '../lib/store';
import type {
  BookingRequest,
  CardBrand,
  Concert,
  Locale,
  NewBookingPayload,
  SaleRound,
} from '../types';

interface CheckoutViewProps {
  locale: Locale;
  copy: CopyDict;
  draft: NewBookingPayload;
  concert: Concert;
  round: SaleRound;
  unitPriceThb: number;
  onBack: () => void;
  onCompletePayment: (payload: NewBookingPayload) => Promise<BookingRequest>;
  onGoToStatus: (refCode?: string) => void;
  onNotify: (msg: string) => void;
}

function formatCardNumber(raw: string): string {
  const digits = raw.replace(/\D/g, '').slice(0, 16);
  return digits.replace(/(\d{4})(?=\d)/g, '$1 ');
}

function formatExpiry(raw: string): string {
  const digits = raw.replace(/\D/g, '').slice(0, 4);
  if (digits.length <= 2) return digits;
  return `${digits.slice(0, 2)}/${digits.slice(2)}`;
}

function CardBrandMark({ brand, inverted }: { brand: CardBrand; inverted?: boolean }) {
  if (brand === 'visa') {
    return (
      <span
        className="text-[18px] font-semibold italic tracking-[0.04em] leading-none select-none"
        style={{
          color: inverted ? 'var(--tone-ink-on-primary)' : 'var(--tone-ink)',
        }}
      >
        VISA
      </span>
    );
  }
  return (
    <span className="inline-flex items-center select-none" aria-label="Mastercard">
      <span
        className="w-5 h-5 rounded-full inline-block"
        style={{
          backgroundColor: inverted
            ? 'rgba(255, 255, 255, 0.92)'
            : 'var(--tone-ink)',
          opacity: 0.9,
        }}
      />
      <span
        className="w-5 h-5 rounded-full inline-block -ml-2"
        style={{
          backgroundColor: inverted
            ? 'rgba(255, 255, 255, 0.45)'
            : 'var(--tone-ink-muted)',
        }}
      />
    </span>
  );
}

export function CheckoutView({
  locale,
  copy,
  draft,
  concert,
  round,
  unitPriceThb,
  onBack,
  onCompletePayment,
  onGoToStatus,
  onNotify,
}: CheckoutViewProps) {
  const [brand, setBrand] = useState<CardBrand>('visa');
  const [cardNumber, setCardNumber] = useState('');
  const [cardHolder, setCardHolder] = useState(draft.customer_name);
  const [expiry, setExpiry] = useState('');
  const [cvv, setCvv] = useState('');
  const [cvvFocused, setCvvFocused] = useState(false);

  const [errors, setErrors] = useState<{
    number?: string;
    holder?: string;
    expiry?: string;
    cvv?: string;
  }>({});
  const [processing, setProcessing] = useState(false);
  const [receipt, setReceipt] = useState<BookingRequest | null>(null);
  const [copiedRef, setCopiedRef] = useState(false);

  const totalThb = unitPriceThb * draft.ticket_qty;
  const formattedUnit = formatPrice(unitPriceThb, locale);
  const formattedTotal = formatPrice(totalThb, locale);

  const concertTitle = locale === 'th' ? concert.title_th : concert.title_en;
  const roundLabel = locale === 'th' ? round.label_th : round.label_en;

  const digits = cardNumber.replace(/\D/g, '');
  const displayNumber = useMemo(() => {
    const padded = digits.padEnd(16, '•');
    return `${padded.slice(0, 4)}  ${padded.slice(4, 8)}  ${padded.slice(8, 12)}  ${padded.slice(12, 16)}`;
  }, [digits]);

  const handleNumberChange = (val: string) => {
    const formatted = formatCardNumber(val);
    setCardNumber(formatted);
    const d = formatted.replace(/\D/g, '');
    if (d.startsWith('4')) setBrand('visa');
    else if (d.startsWith('5') || d.startsWith('2')) setBrand('mastercard');
    if (errors.number && d.length === 16) {
      setErrors((prev) => ({ ...prev, number: undefined }));
    }
  };

  const validate = () => {
    const next: typeof errors = {};
    if (digits.length < 16) next.number = copy.checkoutErrNumber;
    if (!cardHolder.trim()) next.holder = copy.checkoutErrHolder;
    if (!/^(0[1-9]|1[0-2])\/\d{2}$/.test(expiry)) next.expiry = copy.checkoutErrExpiry;
    if (!/^\d{3,4}$/.test(cvv)) next.cvv = copy.checkoutErrCvv;
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (processing || !validate()) return;
    setProcessing(true);
    try {
      await new Promise((r) => window.setTimeout(r, 650));
      const booking = await onCompletePayment({
        ...draft,
        total_price_thb: totalThb,
        card_brand: brand,
        card_last4: digits.slice(-4),
      });
      setReceipt(booking);
    } finally {
      setProcessing(false);
    }
  };

  const handleCopyRef = async (code: string) => {
    try {
      await navigator.clipboard.writeText(code);
      setCopiedRef(true);
      onNotify(copy.confirmCopied);
      setTimeout(() => setCopiedRef(false), 2000);
    } catch {
      onNotify(code);
    }
  };

  const inquiryMessage = buildInquiryMessage({
    locale,
    concertTitle,
    roundLabel,
    zone: draft.preferred_zone,
    qty: draft.ticket_qty,
    region: draft.region,
    refCode: receipt?.reference_code,
  });

  if (receipt) {
    return (
      <div className="tone-page py-8 sm:py-12 max-w-xl space-y-6">
        <div className="tone-card p-6 sm:p-8 space-y-6">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 text-[14px] font-medium text-[var(--tone-success-ink)]">
              <Check size={16} strokeWidth={1.75} aria-hidden="true" />
              {copy.checkoutReceiptHeading}
            </div>
            <h1 className="text-[24px] font-semibold tracking-[var(--tone-tracking-display)] text-[var(--tone-ink)]">
              {concertTitle}
            </h1>
          </div>

          <div className="rounded-[var(--tone-radius-md)] bg-[var(--tone-bg-subtle)] p-4 flex flex-wrap items-center justify-between gap-3">
            <div>
              <div className="text-[12px] text-[var(--tone-ink-muted)]">
                {copy.confirmRefLabel}
              </div>
              <div className="text-[22px] font-semibold tone-tabular tracking-tight text-[var(--tone-ink)] font-[var(--tone-font-mono)]">
                {receipt.reference_code}
              </div>
            </div>
            <button
              type="button"
              className="tone-btn tone-btn-secondary"
              onClick={() => handleCopyRef(receipt.reference_code)}
            >
              {copiedRef ? (
                <Check size={14} strokeWidth={1.5} aria-hidden="true" />
              ) : (
                <Copy size={14} strokeWidth={1.5} aria-hidden="true" />
              )}
              {copiedRef ? copy.confirmCopied : copy.confirmCopy}
            </button>
          </div>

          <dl className="space-y-3 text-[14px] border-t border-[var(--tone-border)] pt-4">
            <div className="flex items-center justify-between gap-3">
              <dt className="text-[var(--tone-ink-muted)]">{copy.checkoutPaidLabel}</dt>
              <dd className="font-semibold tone-tabular text-[var(--tone-ink)]">
                {formatPrice(receipt.total_price_thb || totalThb, locale)}
              </dd>
            </div>
            <div className="flex items-center justify-between gap-3">
              <dt className="text-[var(--tone-ink-muted)]">{copy.checkoutMethodLabel}</dt>
              <dd className="inline-flex items-center gap-2 font-medium text-[var(--tone-ink)] tone-tabular">
                <CardBrandMark brand={receipt.card_brand || brand} />
                <span>•••• {receipt.card_last4 || digits.slice(-4)}</span>
              </dd>
            </div>
            <div className="flex items-center justify-between gap-3">
              <dt className="text-[var(--tone-ink-muted)]">{copy.fieldZone}</dt>
              <dd className="text-[var(--tone-ink)]">
                {draft.preferred_zone} · {copy.ticketsUnit(draft.ticket_qty)}
              </dd>
            </div>
          </dl>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <button
              type="button"
              className="tone-btn tone-btn-primary"
              onClick={() => onGoToStatus(receipt.reference_code)}
            >
              {copy.confirmCheckStatus}
            </button>
            <a
              href={getXProfileUrl()}
              target="_blank"
              rel="noopener noreferrer"
              onClick={async () => {
                try {
                  await navigator.clipboard.writeText(inquiryMessage);
                  onNotify(copy.xDraftCopiedToast);
                } catch {
                  // ignore
                }
              }}
              className="tone-btn tone-btn-secondary"
            >
              <MessageCircle size={14} strokeWidth={1.5} aria-hidden="true" />
              {copy.quoteAskX}
            </a>
            <a
              href={getWhatsAppUrl(inquiryMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="tone-btn tone-btn-ghost"
            >
              {copy.dockWhatsApp}
            </a>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="tone-page py-8 sm:py-12 space-y-6">
      <div className="space-y-2">
        <button
          type="button"
          onClick={onBack}
          className="tone-btn tone-btn-ghost -ml-3"
        >
          <ArrowLeft size={15} strokeWidth={1.5} aria-hidden="true" />
          {copy.checkoutBack}
        </button>
        <h1 className="text-[24px] sm:text-[28px] font-semibold tracking-[var(--tone-tracking-display)] text-[var(--tone-ink)]">
          {copy.checkoutHeading}
        </h1>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left: Interactive Virtual Card + Form */}
        <div className="lg:col-span-7 space-y-6">
          {/* Interactive Matte Bank Card Preview (flips on CVV focus) */}
          <div className="mx-auto max-w-[400px] sm:mx-0">
            <div
              className="relative w-full aspect-[1.586/1]"
              style={{ perspective: '1000px' }}
            >
              <div
                className="relative w-full h-full transition-transform duration-500"
                style={{
                  transformStyle: 'preserve-3d',
                  transform: cvvFocused ? 'rotateY(180deg)' : 'rotateY(0deg)',
                }}
              >
                {/* Front Face */}
                <div
                  className="absolute inset-0 rounded-[var(--tone-radius-xl)] p-6 flex flex-col justify-between"
                  style={{
                    backfaceVisibility: 'hidden',
                    WebkitBackfaceVisibility: 'hidden',
                    backgroundColor: 'var(--tone-primary)',
                    color: 'var(--tone-ink-on-primary)',
                    boxShadow: 'var(--tone-shadow-popover), var(--tone-specular-top)',
                  }}
                >
                  <div className="flex items-start justify-between gap-4">
                    {/* Minimal EMV Chip */}
                    <div
                      className="w-10 h-7 rounded-[6px] opacity-80"
                      style={{
                        border: '1px solid currentColor',
                        backgroundImage:
                          'linear-gradient(90deg, transparent 32%, currentColor 32%, currentColor 34%, transparent 34%, transparent 66%, currentColor 66%, currentColor 68%, transparent 68%)',
                      }}
                      aria-hidden="true"
                    />
                    <CardBrandMark brand={brand} inverted />
                  </div>

                  <div className="space-y-4">
                    <div className="font-[var(--tone-font-mono)] text-[18px] sm:text-[20px] tracking-[0.06em] tone-tabular">
                      {displayNumber}
                    </div>

                    <div className="flex items-end justify-between gap-4 text-[12px]">
                      <div className="min-w-0">
                        <div className="opacity-60">{copy.checkoutCardHolder}</div>
                        <div className="text-[14px] font-medium truncate mt-0.5 uppercase tracking-wide">
                          {cardHolder.trim() || 'YOUR NAME'}
                        </div>
                      </div>
                      <div className="text-right shrink-0">
                        <div className="opacity-60">{copy.checkoutCardValidThru}</div>
                        <div className="text-[14px] font-medium tone-tabular mt-0.5">
                          {expiry || 'MM/YY'}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Back Face */}
                <div
                  className="absolute inset-0 rounded-[var(--tone-radius-xl)] py-6 flex flex-col justify-between"
                  style={{
                    backfaceVisibility: 'hidden',
                    WebkitBackfaceVisibility: 'hidden',
                    transform: 'rotateY(180deg)',
                    backgroundColor: 'var(--tone-primary)',
                    color: 'var(--tone-ink-on-primary)',
                    boxShadow: 'var(--tone-shadow-popover), var(--tone-specular-top)',
                  }}
                >
                  <div
                    className="h-10 w-full mt-2 opacity-40"
                    style={{ backgroundColor: 'var(--tone-ink-on-primary)' }}
                    aria-hidden="true"
                  />

                  <div className="px-6 space-y-2">
                    <div className="text-[12px] opacity-70">
                      {copy.checkoutCardBackLabel}
                    </div>
                    <div
                      className="rounded-[var(--tone-radius-sm)] px-4 py-2.5 flex items-center justify-end"
                      style={{
                        backgroundColor: 'var(--tone-ink-on-primary)',
                        color: 'var(--tone-primary)',
                      }}
                    >
                      <span className="font-[var(--tone-font-mono)] text-[15px] font-medium tracking-[0.14em] tone-tabular">
                        {cvv || '•••'}
                      </span>
                    </div>
                  </div>

                  <div className="px-6 flex justify-end">
                    <CardBrandMark brand={brand} inverted />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Card Form */}
          <form onSubmit={handleSubmit} noValidate className="tone-card p-5 sm:p-6 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <span className="text-[13px] font-medium text-[var(--tone-ink-secondary)]">
                {copy.checkoutCardBrand}
              </span>
              <div className="tone-switcher" role="group" aria-label={copy.checkoutCardBrand}>
                {(['visa', 'mastercard'] as CardBrand[]).map((b) => {
                  const active = brand === b;
                  return (
                    <button
                      key={b}
                      type="button"
                      data-state={active ? 'active' : 'inactive'}
                      onClick={() => setBrand(b)}
                      className={`tone-switcher-item ${active ? 'tone-glass-pill-active' : ''}`}
                    >
                      {b === 'visa' ? 'VISA' : 'Mastercard'}
                    </button>
                  );
                })}
              </div>
            </div>

            <label className="space-y-1.5 block">
              <span className="text-[13px] font-medium text-[var(--tone-ink-secondary)]">
                {copy.checkoutCardNumber}
              </span>
              <input
                type="text"
                inputMode="numeric"
                autoComplete="cc-number"
                placeholder="4242 4242 4242 4242"
                value={cardNumber}
                onChange={(e) => handleNumberChange(e.target.value)}
                className={`tone-field-surface font-[var(--tone-font-mono)] tone-tabular tracking-wide ${
                  errors.number ? 'tone-field-invalid' : ''
                }`}
              />
              {errors.number && (
                <span className="text-[12px] text-[var(--tone-destructive-ink)]">
                  {errors.number}
                </span>
              )}
            </label>

            <label className="space-y-1.5 block">
              <span className="text-[13px] font-medium text-[var(--tone-ink-secondary)]">
                {copy.checkoutCardHolder}
              </span>
              <input
                type="text"
                autoComplete="cc-name"
                value={cardHolder}
                onChange={(e) => {
                  setCardHolder(e.target.value);
                  if (errors.holder && e.target.value.trim()) {
                    setErrors((prev) => ({ ...prev, holder: undefined }));
                  }
                }}
                placeholder="PIMCHANOK JAIDEE"
                className={`tone-field-surface ${errors.holder ? 'tone-field-invalid' : ''}`}
              />
              {errors.holder && (
                <span className="text-[12px] text-[var(--tone-destructive-ink)]">
                  {errors.holder}
                </span>
              )}
            </label>

            <div className="grid grid-cols-2 gap-4">
              <label className="space-y-1.5 block">
                <span className="text-[13px] font-medium text-[var(--tone-ink-secondary)]">
                  {copy.checkoutCardExpiry}
                </span>
                <input
                  type="text"
                  inputMode="numeric"
                  autoComplete="cc-exp"
                  placeholder="09/29"
                  value={expiry}
                  onChange={(e) => {
                    const next = formatExpiry(e.target.value);
                    setExpiry(next);
                    if (errors.expiry && /^(0[1-9]|1[0-2])\/\d{2}$/.test(next)) {
                      setErrors((prev) => ({ ...prev, expiry: undefined }));
                    }
                  }}
                  className={`tone-field-surface font-[var(--tone-font-mono)] tone-tabular ${
                    errors.expiry ? 'tone-field-invalid' : ''
                  }`}
                />
                {errors.expiry && (
                  <span className="text-[12px] text-[var(--tone-destructive-ink)]">
                    {errors.expiry}
                  </span>
                )}
              </label>

              <label className="space-y-1.5 block">
                <span className="text-[13px] font-medium text-[var(--tone-ink-secondary)]">
                  {copy.checkoutCardCvv}
                </span>
                <input
                  type="text"
                  inputMode="numeric"
                  autoComplete="cc-csc"
                  maxLength={4}
                  placeholder="123"
                  value={cvv}
                  onFocus={() => setCvvFocused(true)}
                  onBlur={() => setCvvFocused(false)}
                  onChange={(e) => {
                    const clean = e.target.value.replace(/\D/g, '').slice(0, 4);
                    setCvv(clean);
                    if (errors.cvv && /^\d{3,4}$/.test(clean)) {
                      setErrors((prev) => ({ ...prev, cvv: undefined }));
                    }
                  }}
                  className={`tone-field-surface font-[var(--tone-font-mono)] tone-tabular ${
                    errors.cvv ? 'tone-field-invalid' : ''
                  }`}
                />
                {errors.cvv && (
                  <span className="text-[12px] text-[var(--tone-destructive-ink)]">
                    {errors.cvv}
                  </span>
                )}
              </label>
            </div>

            <div className="space-y-3 pt-1">
              <button
                type="submit"
                disabled={processing}
                className="tone-btn tone-btn-primary w-full min-h-[44px]"
              >
                <Lock size={15} strokeWidth={1.5} aria-hidden="true" />
                {processing ? copy.checkoutProcessing : copy.checkoutPayAction(formattedTotal)}
              </button>

              <div className="flex flex-wrap items-center justify-between gap-2 text-[12px] text-[var(--tone-ink-muted)]">
                <span className="inline-flex items-center gap-1.5">
                  <ShieldCheck size={14} strokeWidth={1.5} aria-hidden="true" />
                  {copy.checkoutSecurityNote}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CreditCard size={14} strokeWidth={1.5} aria-hidden="true" />
                  {copy.checkoutDemoNote}
                </span>
              </div>
            </div>
          </form>
        </div>

        {/* Right: Order Summary */}
        <aside className="lg:col-span-5 tone-card-subtle p-5 sm:p-6 space-y-5">
          <h2 className="text-[16px] font-semibold text-[var(--tone-ink)]">
            {copy.checkoutSummaryTitle}
          </h2>

          <dl className="space-y-3 text-[14px] border-t border-[var(--tone-border)] pt-4">
            <div className="flex items-start justify-between gap-3">
              <dt className="text-[var(--tone-ink-muted)]">{copy.fieldConcert}</dt>
              <dd className="text-right font-medium text-[var(--tone-ink)]">
                {concertTitle}
              </dd>
            </div>
            <div className="flex items-start justify-between gap-3">
              <dt className="text-[var(--tone-ink-muted)]">{copy.fieldRound}</dt>
              <dd className="text-right font-medium text-[var(--tone-ink)]">
                {roundLabel}
              </dd>
            </div>
            <div className="flex items-start justify-between gap-3">
              <dt className="text-[var(--tone-ink-muted)]">{copy.fieldZone}</dt>
              <dd className="text-right font-medium text-[var(--tone-ink)]">
                {draft.preferred_zone}
              </dd>
            </div>
            <div className="flex items-start justify-between gap-3">
              <dt className="text-[var(--tone-ink-muted)]">{copy.fieldCustomerName}</dt>
              <dd className="text-right text-[var(--tone-ink)]">
                {draft.customer_name}
              </dd>
            </div>
            <div className="flex items-start justify-between gap-3">
              <dt className="text-[var(--tone-ink-muted)]">{copy.priceUnitLabel}</dt>
              <dd className="text-right tone-tabular text-[var(--tone-ink)]">
                {formattedUnit} × {draft.ticket_qty}
              </dd>
            </div>
          </dl>

          <div className="border-t border-[var(--tone-border)] pt-4 flex items-baseline justify-between gap-3">
            <span className="text-[14px] font-medium text-[var(--tone-ink-secondary)]">
              {copy.priceTotalLabel}
            </span>
            <span className="text-[24px] font-semibold tone-tabular tracking-tight text-[var(--tone-ink)]">
              {formattedTotal}
            </span>
          </div>
        </aside>
      </div>
    </div>
  );
}
