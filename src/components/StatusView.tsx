import { useEffect, useState } from 'react';
import { MessageCircle, Search } from 'lucide-react';
import type { CopyDict } from '../lib/i18n';
import { buildInquiryMessage, formatPrice, getWhatsAppUrl, getXProfileUrl } from '../lib/store';
import type { BookingRequest, BookingStatus, Concert, Locale, SaleRound } from '../types';
import { BookingStatusLabel } from './StatusIcon';

interface StatusViewProps {
  locale: Locale;
  copy: CopyDict;
  concerts: Concert[];
  rounds: SaleRound[];
  bookings: BookingRequest[];
  initialRef?: string;
  onNotify: (msg: string) => void;
}

const PROGRESS_STEPS: BookingStatus[] = ['requested', 'confirmed', 'quoted', 'completed'];

export function StatusView({
  locale,
  copy,
  concerts,
  rounds,
  bookings,
  initialRef,
  onNotify,
}: StatusViewProps) {
  const [query, setQuery] = useState(initialRef || '');
  const [searchedCode, setSearchedCode] = useState(initialRef ? initialRef.trim().toUpperCase() : '');

  useEffect(() => {
    if (initialRef) {
      setQuery(initialRef);
      setSearchedCode(initialRef.trim().toUpperCase());
    }
  }, [initialRef]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSearchedCode(query.trim().toUpperCase());
  };

  const matched = searchedCode
    ? bookings.find((b) => b.reference_code.toUpperCase() === searchedCode)
    : undefined;

  const matchedConcert = matched
    ? concerts.find((c) => c.id === matched.concert_id)
    : undefined;
  const matchedRound = matched
    ? rounds.find((r) => r.id === matched.round_id)
    : undefined;

  const activeStepIdx =
    matched && matched.status !== 'cancelled'
      ? PROGRESS_STEPS.indexOf(matched.status)
      : -1;

  const message =
    matched && matchedConcert && matchedRound
      ? buildInquiryMessage({
          locale,
          concertTitle: locale === 'th' ? matchedConcert.title_th : matchedConcert.title_en,
          roundLabel: locale === 'th' ? matchedRound.label_th : matchedRound.label_en,
          zone: matched.preferred_zone,
          qty: matched.ticket_qty,
          region: matched.region,
          refCode: matched.reference_code,
        })
      : '';

  const handleOpenX = async () => {
    try {
      await navigator.clipboard.writeText(message);
      onNotify(copy.xDraftCopiedToast);
    } catch {
      // ignore
    }
  };

  return (
    <div className="tone-page py-8 sm:py-12 max-w-2xl space-y-8">
      <section className="space-y-4">
        <h1 className="text-[24px] sm:text-[28px] font-semibold tracking-[var(--tone-tracking-display)] text-[var(--tone-ink)]">
          {copy.lookupHeading}
        </h1>

        <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3">
          <label className="sr-only" htmlFor="ref-lookup-input">
            {copy.lookupLabel}
          </label>
          <input
            id="ref-lookup-input"
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={copy.lookupPlaceholder}
            className="tone-field-surface font-[var(--tone-font-mono)] uppercase tracking-wide flex-1"
          />
          <button type="submit" className="tone-btn tone-btn-primary shrink-0">
            <Search size={15} strokeWidth={1.5} aria-hidden="true" />
            {copy.lookupAction}
          </button>
        </form>

        <div className="flex flex-wrap items-center gap-2 text-[13px] text-[var(--tone-ink-muted)]">
          <span>{copy.lookupTryDemo}:</span>
          {['Q-TYN-042', 'Q-TYN-043'].map((code) => (
            <button
              key={code}
              type="button"
              onClick={() => {
                setQuery(code);
                setSearchedCode(code);
              }}
              className="px-2.5 py-1 rounded-[var(--tone-radius-sm)] bg-[var(--tone-bg-subtle)] text-[var(--tone-ink-secondary)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)] font-[var(--tone-font-mono)] text-[12px] cursor-pointer transition-colors"
            >
              {code}
            </button>
          ))}
        </div>
      </section>

      {searchedCode && !matched && (
        <div className="tone-card-subtle p-6 text-[14px] text-[var(--tone-ink-secondary)]">
          {copy.lookupNotFound}
        </div>
      )}

      {matched && (
        <section className="tone-card p-6 sm:p-8 space-y-6">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="space-y-1">
              <div className="text-[20px] font-semibold text-[var(--tone-ink)] font-[var(--tone-font-mono)]">
                {matched.reference_code}
              </div>
              <div className="text-[14px] text-[var(--tone-ink-secondary)]">
                {matchedConcert
                  ? locale === 'th'
                    ? matchedConcert.title_th
                    : matchedConcert.title_en
                  : matched.concert_id}
              </div>
            </div>
            <BookingStatusLabel
              status={matched.status}
              label={copy.bookingStatusLabel[matched.status]}
            />
          </div>

          {matched.status !== 'cancelled' && (
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-1">
              {PROGRESS_STEPS.map((step, idx) => {
                const done = idx <= activeStepIdx;
                return (
                  <div key={step} className="space-y-2">
                    <div
                      className="h-1.5 rounded-[var(--tone-radius-pill)]"
                      style={{
                        backgroundColor: done
                          ? 'var(--tone-primary)'
                          : 'var(--tone-bg-subtle)',
                      }}
                    />
                    <div
                      className="text-[13px] font-medium"
                      style={{
                        color: done ? 'var(--tone-ink)' : 'var(--tone-ink-muted)',
                      }}
                    >
                      {copy.bookingStatusLabel[step]}
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-[var(--tone-border)] text-[14px]">
            <div>
              <dt className="text-[13px] text-[var(--tone-ink-muted)]">
                {copy.lookupNameOnTicket}
              </dt>
              <dd className="font-medium text-[var(--tone-ink)] mt-0.5">
                {matched.customer_name}
              </dd>
            </div>
            <div>
              <dt className="text-[13px] text-[var(--tone-ink-muted)]">
                {copy.lookupRound}
              </dt>
              <dd className="font-medium text-[var(--tone-ink)] mt-0.5">
                {matchedRound
                  ? locale === 'th'
                    ? matchedRound.label_th
                    : matchedRound.label_en
                  : matched.round_id}
              </dd>
            </div>
            <div>
              <dt className="text-[13px] text-[var(--tone-ink-muted)]">
                {copy.lookupZone}
              </dt>
              <dd className="font-medium text-[var(--tone-ink)] mt-0.5">
                {matched.preferred_zone}
              </dd>
            </div>
            <div>
              <dt className="text-[13px] text-[var(--tone-ink-muted)]">
                {copy.lookupQty}
              </dt>
              <dd className="font-medium text-[var(--tone-ink)] mt-0.5 tone-tabular">
                {copy.ticketsUnit(matched.ticket_qty)}
              </dd>
            </div>
            {matched.total_price_thb && (
              <div>
                <dt className="text-[13px] text-[var(--tone-ink-muted)]">
                  {copy.checkoutPaidLabel}
                </dt>
                <dd className="font-semibold text-[var(--tone-ink)] mt-0.5 tone-tabular">
                  {formatPrice(matched.total_price_thb, locale)}
                </dd>
              </div>
            )}
            {matched.card_last4 && (
              <div>
                <dt className="text-[13px] text-[var(--tone-ink-muted)]">
                  {copy.checkoutMethodLabel}
                </dt>
                <dd className="font-medium text-[var(--tone-ink)] mt-0.5 tone-tabular">
                  {(matched.card_brand || 'visa').toUpperCase()} •••• {matched.card_last4}
                </dd>
              </div>
            )}
            {matched.appointment_at && (
              <div className="sm:col-span-2">
                <dt className="text-[13px] text-[var(--tone-ink-muted)]">
                  {copy.lookupAppointment}
                </dt>
                <dd className="font-medium text-[var(--tone-ink)] mt-0.5 tone-tabular">
                  {matched.appointment_at}
                </dd>
              </div>
            )}
            <div className="sm:col-span-2">
              <dt className="text-[13px] text-[var(--tone-ink-muted)]">
                {copy.lookupQuoteNote}
              </dt>
              <dd className="text-[var(--tone-ink)] mt-0.5 leading-relaxed">
                {matched.quote_note || copy.lookupNoNote}
              </dd>
            </div>
          </dl>

          <div className="flex flex-wrap gap-3 pt-2 border-t border-[var(--tone-border)]">
            <a
              href={getXProfileUrl()}
              target="_blank"
              rel="noopener noreferrer"
              onClick={handleOpenX}
              className="tone-btn tone-btn-secondary"
            >
              <MessageCircle size={14} strokeWidth={1.5} aria-hidden="true" />
              {copy.dockX} (@erin_wang3)
            </a>
            <a
              href={getWhatsAppUrl(message)}
              target="_blank"
              rel="noopener noreferrer"
              className="tone-btn tone-btn-secondary"
            >
              <MessageCircle size={14} strokeWidth={1.5} aria-hidden="true" />
              {copy.dockWhatsApp}
            </a>
          </div>
        </section>
      )}
    </div>
  );
}
