import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowRight,
  Calendar,
  Check,
  ChevronLeft,
  ChevronRight,
  Clock,
  Copy,
  Globe,
  MapPin,
  MessageCircle,
  Send,
  ShieldCheck,
  Ticket,
} from 'lucide-react';
import type { CopyDict } from '../lib/i18n';
import { formatEventDate } from '../lib/i18n';
import {
  buildInquiryMessage,
  getCountdownParts,
  getWhatsAppUrl,
  getXProfileUrl,
} from '../lib/store';
import type {
  BookingRequest,
  BuyerRegion,
  Concert,
  ContactChannel,
  Locale,
  NewBookingPayload,
  PaymentMethod,
  SaleRound,
} from '../types';
import { ConcertStatusLabel } from './StatusIcon';

interface EventsViewProps {
  locale: Locale;
  copy: CopyDict;
  concerts: Concert[];
  rounds: SaleRound[];
  onSubmitBooking: (payload: NewBookingPayload) => Promise<BookingRequest>;
  onGoToStatus: (refCode?: string) => void;
  onNotify: (msg: string) => void;
}

function pad2(n: number) {
  return String(n).padStart(2, '0');
}

export function EventsView({
  locale,
  copy,
  concerts,
  rounds,
  onSubmitBooking,
  onGoToStatus,
  onNotify,
}: EventsViewProps) {
  const featuredConcerts = useMemo(() => {
    const list = concerts.filter((c) => c.is_featured);
    return list.length > 0 ? list : concerts.slice(0, 1);
  }, [concerts]);

  const [heroIndex, setHeroIndex] = useState(0);
  const [heroPaused, setHeroPaused] = useState(false);
  const [nowMs, setNowMs] = useState(() => Date.now());

  useEffect(() => {
    const id = window.setInterval(() => setNowMs(Date.now()), 1000);
    return () => window.clearInterval(id);
  }, []);

  useEffect(() => {
    if (featuredConcerts.length <= 1 || heroPaused) return;
    const id = window.setInterval(() => {
      setHeroIndex((idx) => (idx + 1) % featuredConcerts.length);
    }, 8000);
    return () => window.clearInterval(id);
  }, [featuredConcerts.length, heroPaused]);

  const safeHeroIndex = heroIndex % Math.max(1, featuredConcerts.length);
  const heroConcert = featuredConcerts[safeHeroIndex] || concerts[0];

  const [selectedConcertId, setSelectedConcertId] = useState<string>(
    concerts[0]?.id || ''
  );

  const selectedConcert = useMemo(
    () => concerts.find((c) => c.id === selectedConcertId) || heroConcert,
    [concerts, selectedConcertId, heroConcert]
  );

  const concertRounds = useMemo(
    () => rounds.filter((r) => r.concert_id === selectedConcert?.id),
    [rounds, selectedConcert]
  );

  const [selectedRoundId, setSelectedRoundId] = useState<string>(() => {
    const firstOpen = rounds.find(
      (r) => r.concert_id === concerts[0]?.id && r.is_open && r.slots_taken < r.slot_limit
    );
    return firstOpen?.id || rounds.find((r) => r.concert_id === concerts[0]?.id)?.id || '';
  });

  const activeRound = useMemo(() => {
    const match = concertRounds.find((r) => r.id === selectedRoundId);
    if (match) return match;
    return (
      concertRounds.find((r) => r.is_open && r.slots_taken < r.slot_limit) ||
      concertRounds[0]
    );
  }, [concertRounds, selectedRoundId]);

  const [zone, setZone] = useState<string>(concerts[0]?.zone_options[0] || '');
  const activeZone = useMemo(() => {
    if (selectedConcert?.zone_options.includes(zone)) return zone;
    return selectedConcert?.zone_options[0] || '';
  }, [selectedConcert, zone]);

  const [qty, setQty] = useState<number>(1);
  const [region, setRegion] = useState<BuyerRegion>(locale === 'th' ? 'thailand' : 'abroad');
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('credit_card_press');
  const [customerName, setCustomerName] = useState('');
  const [contactChannel, setContactChannel] = useState<ContactChannel>('x');
  const [contactHandle, setContactHandle] = useState('');
  const [notes, setNotes] = useState('');

  const [isComposing, setIsComposing] = useState(false);
  const [errors, setErrors] = useState<{ name?: string; contact?: string; round?: string }>({});
  const [submitting, setSubmitting] = useState(false);
  const [confirmed, setConfirmed] = useState<BookingRequest | null>(null);
  const [copiedRef, setCopiedRef] = useState(false);

  const formSectionRef = useRef<HTMLElement>(null);

  const selectConcert = (concertId: string, scrollToForm = false) => {
    setSelectedConcertId(concertId);
    setConfirmed(null);
    const nextRounds = rounds.filter((r) => r.concert_id === concertId);
    const firstOpen = nextRounds.find((r) => r.is_open && r.slots_taken < r.slot_limit);
    setSelectedRoundId(firstOpen?.id || nextRounds[0]?.id || '');
    const c = concerts.find((item) => item.id === concertId);
    if (c && c.zone_options.length > 0) setZone(c.zone_options[0]);
    if (scrollToForm) {
      formSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const getNextRoundTarget = (concertId: string): SaleRound | undefined => {
    const list = rounds
      .filter((r) => r.concert_id === concertId && r.sale_starts_at)
      .sort(
        (a, b) =>
          new Date(a.sale_starts_at || 0).getTime() -
          new Date(b.sale_starts_at || 0).getTime()
      );
    const upcoming = list.find(
      (r) => new Date(r.sale_starts_at || 0).getTime() > nowMs
    );
    return upcoming || list[0];
  };

  const heroRounds = useMemo(
    () => rounds.filter((r) => r.concert_id === heroConcert?.id),
    [rounds, heroConcert]
  );

  const heroNextRound = heroConcert ? getNextRoundTarget(heroConcert.id) : undefined;
  const heroCountdown = getCountdownParts(heroNextRound?.sale_starts_at, nowMs);

  const concertTitle = (c?: Concert) =>
    c ? (locale === 'th' ? c.title_th : c.title_en) : '';
  const concertVenue = (c?: Concert) =>
    c ? (locale === 'th' ? c.venue_th : c.venue_en) : '';
  const roundLabel = (r?: SaleRound) =>
    r ? (locale === 'th' ? r.label_th : r.label_en) : '';

  const slotsLeft = activeRound
    ? Math.max(0, activeRound.slot_limit - activeRound.slots_taken)
    : 0;
  const isRoundHighDemand = activeRound
    ? activeRound.is_open && slotsLeft <= Math.max(3, Math.ceil(activeRound.slot_limit * 0.25))
    : false;

  const inquiryMessage = useMemo(
    () =>
      buildInquiryMessage({
        locale,
        concertTitle: concertTitle(selectedConcert),
        roundLabel: roundLabel(activeRound),
        zone: activeZone,
        qty,
        region,
        refCode: confirmed?.reference_code,
      }),
    [locale, selectedConcert, activeRound, activeZone, qty, region, confirmed]
  );

  const handleOpenX = async () => {
    try {
      await navigator.clipboard.writeText(inquiryMessage);
      onNotify(copy.xDraftCopiedToast);
    } catch {
      // clipboard blocked — still open profile
    }
  };

  const validate = () => {
    const next: { name?: string; contact?: string; round?: string } = {};
    if (!customerName.trim()) next.name = copy.validationName;
    if (!contactHandle.trim()) next.contact = copy.validationContact;
    if (!activeRound || !activeRound.is_open) {
      next.round = copy.validationRound;
    } else if (activeRound.slots_taken >= activeRound.slot_limit) {
      next.round = copy.validationFull;
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isComposing || submitting) return;
    if (!validate() || !selectedConcert || !activeRound) return;

    setSubmitting(true);
    try {
      const booking = await onSubmitBooking({
        concert_id: selectedConcert.id,
        round_id: activeRound.id,
        customer_name: customerName.trim(),
        region,
        contact_channel: contactChannel,
        contact_handle: contactHandle.trim(),
        preferred_zone: activeZone,
        ticket_qty: qty,
        payment_method: paymentMethod,
        notes: notes.trim(),
      });
      setConfirmed(booking);
      setCustomerName('');
      setContactHandle('');
      setNotes('');
      setErrors({});
    } finally {
      setSubmitting(false);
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

  if (!heroConcert) return null;

  return (
    <div className="tone-page py-8 sm:py-12 space-y-12 sm:space-y-16">
      {/* Multi-Show Featured Hero Stage with Live Countdown */}
      <section
        className="tone-card-subtle p-6 sm:p-10 space-y-6"
        onMouseEnter={() => setHeroPaused(true)}
        onMouseLeave={() => setHeroPaused(false)}
      >
        {featuredConcerts.length > 1 && (
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="tone-switcher overflow-x-auto tone-no-scrollbar max-w-full">
              {featuredConcerts.map((item, idx) => {
                const active = idx === safeHeroIndex;
                return (
                  <button
                    key={item.id}
                    type="button"
                    data-state={active ? 'active' : 'inactive'}
                    onClick={() => setHeroIndex(idx)}
                    className={`tone-switcher-item ${active ? 'tone-glass-pill-active' : ''}`}
                  >
                    {item.artist}
                  </button>
                );
              })}
            </div>

            <div className="flex items-center gap-1 shrink-0">
              <button
                type="button"
                aria-label={copy.heroPrevShow}
                className="tone-btn tone-btn-ghost tone-btn-icon"
                onClick={() =>
                  setHeroIndex(
                    (idx) => (idx - 1 + featuredConcerts.length) % featuredConcerts.length
                  )
                }
              >
                <ChevronLeft size={16} strokeWidth={1.5} aria-hidden="true" />
              </button>
              <button
                type="button"
                aria-label={copy.heroNextShow}
                className="tone-btn tone-btn-ghost tone-btn-icon"
                onClick={() => setHeroIndex((idx) => (idx + 1) % featuredConcerts.length)}
              >
                <ChevronRight size={16} strokeWidth={1.5} aria-hidden="true" />
              </button>
            </div>
          </div>
        )}

        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          <div className="space-y-4 max-w-2xl">
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-[13px] text-[var(--tone-ink-secondary)]">
              <ConcertStatusLabel
                status={heroConcert.status}
                label={
                  heroConcert.status === 'open'
                    ? copy.statusOpen
                    : heroConcert.status === 'soon'
                    ? copy.statusSoon
                    : copy.statusClosed
                }
              />
              <span className="text-[var(--tone-ink-muted)]">{heroConcert.promoter_tag}</span>
            </div>

            <h1 className="text-[28px] sm:text-[40px] leading-[1.12] font-semibold tracking-[var(--tone-tracking-display)] text-[var(--tone-ink)]">
              {concertTitle(heroConcert)}
            </h1>

            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-[14px] text-[var(--tone-ink-secondary)]">
              <span className="inline-flex items-center gap-1.5 tone-tabular">
                <Calendar size={15} strokeWidth={1.5} aria-hidden="true" />
                {formatEventDate(heroConcert.event_date, locale)}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <MapPin size={15} strokeWidth={1.5} aria-hidden="true" />
                {concertVenue(heroConcert)}
              </span>
            </div>

            {/* Live Countdown Block */}
            {heroCountdown && (
              <div className="pt-1 space-y-2">
                <div className="inline-flex items-center gap-1.5 text-[13px] text-[var(--tone-ink-muted)]">
                  <Clock size={14} strokeWidth={1.5} aria-hidden="true" />
                  <span>
                    {heroCountdown.isLive
                      ? copy.heroLiveNow
                      : `${copy.heroCountdownLabel} · ${roundLabel(heroNextRound)}`}
                  </span>
                </div>

                {!heroCountdown.isLive && (
                  <div className="flex flex-wrap items-center gap-2">
                    {[
                      { val: pad2(heroCountdown.days), unit: copy.countdownDays },
                      { val: pad2(heroCountdown.hours), unit: copy.countdownHours },
                      { val: pad2(heroCountdown.minutes), unit: copy.countdownMinutes },
                      { val: pad2(heroCountdown.seconds), unit: copy.countdownSeconds },
                    ].map((part) => (
                      <div
                        key={part.unit}
                        className="rounded-[var(--tone-radius-md)] bg-[var(--tone-bg-card)] px-3 py-2 min-w-[58px] text-center"
                      >
                        <div className="text-[18px] font-semibold leading-none tone-tabular text-[var(--tone-ink)]">
                          {part.val}
                        </div>
                        <div className="text-[12px] text-[var(--tone-ink-muted)] mt-1">
                          {part.unit}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-1 text-[13px] text-[var(--tone-ink-secondary)]">
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck size={14} strokeWidth={1.5} aria-hidden="true" />
                {copy.heroCardNameAssurance}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Globe size={14} strokeWidth={1.5} aria-hidden="true" />
                {copy.heroBothBuyers}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Ticket size={14} strokeWidth={1.5} aria-hidden="true" />
                {copy.heroLimitedSlots}
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                type="button"
                className="tone-btn tone-btn-primary"
                onClick={() => selectConcert(heroConcert.id, true)}
              >
                {copy.heroActionPrimary}
                <ArrowRight size={15} strokeWidth={1.5} aria-hidden="true" />
              </button>
              <button
                type="button"
                className="tone-btn tone-btn-secondary"
                onClick={() => onGoToStatus()}
              >
                {copy.heroActionSecondary}
              </button>
            </div>
          </div>

          {/* Live Round Availability (tonal rows, no nested borders) */}
          <div className="w-full lg:w-[320px] space-y-2.5 shrink-0">
            {heroRounds.map((round) => {
              const left = Math.max(0, round.slot_limit - round.slots_taken);
              const pct =
                round.slot_limit > 0
                  ? Math.min(100, Math.round((round.slots_taken / round.slot_limit) * 100))
                  : 0;
              return (
                <button
                  key={round.id}
                  type="button"
                  onClick={() => {
                    selectConcert(heroConcert.id, true);
                    setSelectedRoundId(round.id);
                  }}
                  className="w-full text-left rounded-[var(--tone-radius-md)] bg-[var(--tone-bg-card)] px-4 py-3.5 transition-colors hover:bg-[var(--tone-bg-hover)] cursor-pointer"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[14px] font-medium text-[var(--tone-ink)]">
                      {roundLabel(round)}
                    </span>
                    <span className="text-[12px] tone-tabular text-[var(--tone-ink-muted)]">
                      {!round.is_open
                        ? copy.roundClosed
                        : left === 0
                        ? copy.roundFull
                        : copy.slotsLeftLabel(left, round.slot_limit)}
                    </span>
                  </div>
                  <div className="mt-1 text-[13px] tone-tabular text-[var(--tone-ink-muted)]">
                    {round.sale_date}
                  </div>
                  <div className="mt-2.5 h-1.5 w-full rounded-[var(--tone-radius-pill)] bg-[var(--tone-bg-subtle)] overflow-hidden">
                    <div
                      className="h-full rounded-[var(--tone-radius-pill)] transition-[width] duration-200"
                      style={{
                        width: `${pct}%`,
                        backgroundColor:
                          left === 0
                            ? 'var(--tone-destructive-ink)'
                            : 'var(--tone-primary)',
                      }}
                    />
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Open Shows Catalog (more than 3 shows) */}
      <section className="space-y-4">
        <div className="flex items-baseline justify-between gap-3">
          <h2 className="text-[18px] font-semibold tracking-[var(--tone-tracking-heading)] text-[var(--tone-ink)]">
            {copy.upcomingHeading}
          </h2>
          <span className="text-[13px] tone-tabular text-[var(--tone-ink-muted)]">
            {concerts.filter((c) => c.status === 'open').length} / {concerts.length}
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {concerts.map((concert) => {
            const cRounds = rounds.filter((r) => r.concert_id === concert.id);
            const openCount = cRounds.reduce(
              (sum, r) => (r.is_open ? sum + Math.max(0, r.slot_limit - r.slots_taken) : sum),
              0
            );
            const limitCount = cRounds.reduce(
              (sum, r) => (r.is_open ? sum + r.slot_limit : sum),
              0
            );
            const isSelected = concert.id === selectedConcert?.id;
            const nextRound = getNextRoundTarget(concert.id);
            const cd = getCountdownParts(nextRound?.sale_starts_at, nowMs);

            return (
              <button
                key={concert.id}
                type="button"
                onClick={() => selectConcert(concert.id, true)}
                className="tone-card-interactive text-left p-5 flex flex-col justify-between gap-5 cursor-pointer"
                style={
                  isSelected
                    ? { boxShadow: '0 0 0 1.5px var(--tone-ink)' }
                    : undefined
                }
              >
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <ConcertStatusLabel
                      status={concert.status}
                      label={
                        concert.status === 'open'
                          ? copy.statusOpen
                          : concert.status === 'soon'
                          ? copy.statusSoon
                          : copy.statusClosed
                      }
                    />
                    <span className="text-[12px] text-[var(--tone-ink-muted)]">
                      {concert.promoter_tag}
                    </span>
                  </div>
                  <div className="text-[16px] font-semibold leading-snug text-[var(--tone-ink)]">
                    {concertTitle(concert)}
                  </div>
                  <div className="space-y-1 text-[13px] text-[var(--tone-ink-secondary)]">
                    <div className="tone-tabular">
                      {formatEventDate(concert.event_date, locale)}
                    </div>
                    <div>{concertVenue(concert)}</div>
                  </div>

                  {cd && (
                    <div className="inline-flex items-center gap-1.5 text-[12px] tone-tabular text-[var(--tone-ink-muted)] pt-1">
                      <Clock size={12} strokeWidth={1.5} aria-hidden="true" />
                      {cd.isLive ? (
                        <span>{copy.heroLiveNow}</span>
                      ) : (
                        <span>
                          {cd.days}
                          {copy.countdownDays} {pad2(cd.hours)}
                          {copy.countdownHours} {pad2(cd.minutes)}
                          {copy.countdownMinutes} {pad2(cd.seconds)}
                          {copy.countdownSeconds}
                        </span>
                      )}
                    </div>
                  )}
                </div>

                <div className="flex items-center justify-between gap-2 pt-3 border-t border-[var(--tone-border)] text-[13px]">
                  <span className="tone-tabular text-[var(--tone-ink-muted)]">
                    {limitCount > 0
                      ? copy.slotsLeftLabel(openCount, limitCount)
                      : copy.roundClosed}
                  </span>
                  <span className="font-medium text-[var(--tone-ink)]">
                    {isSelected ? copy.selectedShow : copy.selectShow}
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* 3-Step Process */}
      <section className="space-y-4">
        <h2 className="text-[18px] font-semibold tracking-[var(--tone-tracking-heading)] text-[var(--tone-ink)]">
          {copy.stepsHeading}
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {[
            { num: '1', title: copy.step1Title, body: copy.step1Body },
            { num: '2', title: copy.step2Title, body: copy.step2Body },
            { num: '3', title: copy.step3Title, body: copy.step3Body },
          ].map((step) => (
            <div key={step.num} className="tone-card-subtle p-5 space-y-2">
              <div className="text-[13px] font-medium tone-tabular text-[var(--tone-ink-muted)]">
                {step.num}
              </div>
              <div className="text-[15px] font-medium text-[var(--tone-ink)]">
                {step.title}
              </div>
              <div className="text-[14px] text-[var(--tone-ink-secondary)] leading-relaxed">
                {step.body}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Quote Estimator & Booking Request Form */}
      <section ref={formSectionRef} id="booking" className="scroll-mt-20 space-y-4">
        <h2 className="text-[20px] font-semibold tracking-[var(--tone-tracking-heading)] text-[var(--tone-ink)]">
          {copy.bookingHeading}
        </h2>

        {confirmed ? (
          <div className="tone-card p-6 sm:p-8 space-y-6 max-w-xl">
            <div className="space-y-2">
              <div className="inline-flex items-center gap-2 text-[14px] font-medium text-[var(--tone-success-ink)]">
                <Check size={16} strokeWidth={1.75} aria-hidden="true" />
                {copy.confirmHeading}
              </div>
              <div className="text-[14px] text-[var(--tone-ink-secondary)]">
                {copy.confirmNextStep}
              </div>
            </div>

            <div className="rounded-[var(--tone-radius-md)] bg-[var(--tone-bg-subtle)] p-4 flex flex-wrap items-center justify-between gap-3">
              <div>
                <div className="text-[12px] text-[var(--tone-ink-muted)]">
                  {copy.confirmRefLabel}
                </div>
                <div className="text-[22px] font-semibold tone-tabular tracking-tight text-[var(--tone-ink)] font-[var(--tone-font-mono)]">
                  {confirmed.reference_code}
                </div>
              </div>
              <button
                type="button"
                className="tone-btn tone-btn-secondary"
                onClick={() => handleCopyRef(confirmed.reference_code)}
              >
                {copiedRef ? (
                  <Check size={14} strokeWidth={1.5} aria-hidden="true" />
                ) : (
                  <Copy size={14} strokeWidth={1.5} aria-hidden="true" />
                )}
                {copiedRef ? copy.confirmCopied : copy.confirmCopy}
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                className="tone-btn tone-btn-primary"
                onClick={() => onGoToStatus(confirmed.reference_code)}
              >
                {copy.confirmCheckStatus}
              </button>
              <a
                href={getXProfileUrl()}
                target="_blank"
                rel="noopener noreferrer"
                onClick={handleOpenX}
                className="tone-btn tone-btn-secondary"
              >
                <MessageCircle size={14} strokeWidth={1.5} aria-hidden="true" />
                {copy.quoteAskX}
              </a>
              <button
                type="button"
                className="tone-btn tone-btn-ghost"
                onClick={() => setConfirmed(null)}
              >
                {copy.confirmAnother}
              </button>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="lg:col-span-7 tone-card p-5 sm:p-6 space-y-5"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <label className="space-y-1.5 block sm:col-span-2">
                  <span className="text-[13px] font-medium text-[var(--tone-ink-secondary)]">
                    {copy.fieldConcert}
                  </span>
                  <select
                    className="tone-field-surface"
                    value={selectedConcert?.id || ''}
                    onChange={(e) => selectConcert(e.target.value, false)}
                  >
                    {concerts.map((c) => (
                      <option key={c.id} value={c.id}>
                        {concertTitle(c)}
                      </option>
                    ))}
                  </select>
                </label>

                <label className="space-y-1.5 block">
                  <span className="text-[13px] font-medium text-[var(--tone-ink-secondary)]">
                    {copy.fieldRound}
                  </span>
                  <select
                    className={`tone-field-surface ${errors.round ? 'tone-field-invalid' : ''}`}
                    value={activeRound?.id || ''}
                    onChange={(e) => {
                      setSelectedRoundId(e.target.value);
                      if (errors.round) setErrors((prev) => ({ ...prev, round: undefined }));
                    }}
                  >
                    {concertRounds.map((r) => {
                      const left = Math.max(0, r.slot_limit - r.slots_taken);
                      const suffix = !r.is_open
                        ? ` (${copy.roundClosed})`
                        : left === 0
                        ? ` (${copy.roundFull})`
                        : ` (${left})`;
                      return (
                        <option key={r.id} value={r.id}>
                          {roundLabel(r)}
                          {suffix}
                        </option>
                      );
                    })}
                  </select>
                  {errors.round && (
                    <span className="text-[12px] text-[var(--tone-destructive-ink)]">
                      {errors.round}
                    </span>
                  )}
                </label>

                <label className="space-y-1.5 block">
                  <span className="text-[13px] font-medium text-[var(--tone-ink-secondary)]">
                    {copy.fieldZone}
                  </span>
                  <select
                    className="tone-field-surface"
                    value={activeZone}
                    onChange={(e) => setZone(e.target.value)}
                  >
                    {(selectedConcert?.zone_options || []).map((z) => (
                      <option key={z} value={z}>
                        {z}
                      </option>
                    ))}
                  </select>
                </label>

                <label className="space-y-1.5 block">
                  <span className="text-[13px] font-medium text-[var(--tone-ink-secondary)]">
                    {copy.fieldQty}
                  </span>
                  <select
                    className="tone-field-surface tone-tabular"
                    value={qty}
                    onChange={(e) => setQty(Number(e.target.value))}
                  >
                    {[1, 2, 3, 4].map((n) => (
                      <option key={n} value={n}>
                        {copy.ticketsUnit(n)}
                      </option>
                    ))}
                  </select>
                </label>

                <label className="space-y-1.5 block">
                  <span className="text-[13px] font-medium text-[var(--tone-ink-secondary)]">
                    {copy.fieldRegion}
                  </span>
                  <select
                    className="tone-field-surface"
                    value={region}
                    onChange={(e) => setRegion(e.target.value as BuyerRegion)}
                  >
                    <option value="thailand">{copy.regionThailand}</option>
                    <option value="abroad">{copy.regionAbroad}</option>
                  </select>
                </label>

                <label className="space-y-1.5 block sm:col-span-2">
                  <span className="text-[13px] font-medium text-[var(--tone-ink-secondary)]">
                    {copy.fieldPayment}
                  </span>
                  <select
                    className="tone-field-surface"
                    value={paymentMethod}
                    onChange={(e) => setPaymentMethod(e.target.value as PaymentMethod)}
                  >
                    <option value="credit_card_press">{copy.paymentCardPress}</option>
                    <option value="bank_transfer_after">{copy.paymentBankAfter}</option>
                  </select>
                </label>

                <label className="space-y-1.5 block sm:col-span-2">
                  <span className="text-[13px] font-medium text-[var(--tone-ink-secondary)]">
                    {copy.fieldCustomerName}
                  </span>
                  <input
                    type="text"
                    className={`tone-field-surface ${errors.name ? 'tone-field-invalid' : ''}`}
                    placeholder={copy.placeholderCustomerName}
                    value={customerName}
                    onCompositionStart={() => setIsComposing(true)}
                    onCompositionEnd={() => setIsComposing(false)}
                    onChange={(e) => {
                      setCustomerName(e.target.value);
                      if (errors.name && e.target.value.trim()) {
                        setErrors((prev) => ({ ...prev, name: undefined }));
                      }
                    }}
                  />
                  {errors.name && (
                    <span className="text-[12px] text-[var(--tone-destructive-ink)]">
                      {errors.name}
                    </span>
                  )}
                </label>

                <label className="space-y-1.5 block">
                  <span className="text-[13px] font-medium text-[var(--tone-ink-secondary)]">
                    {copy.fieldContactChannel}
                  </span>
                  <select
                    className="tone-field-surface"
                    value={contactChannel}
                    onChange={(e) => setContactChannel(e.target.value as ContactChannel)}
                  >
                    <option value="x">X (@erin_wang3)</option>
                    <option value="whatsapp">WhatsApp</option>
                    <option value="email">Email</option>
                  </select>
                </label>

                <label className="space-y-1.5 block">
                  <span className="text-[13px] font-medium text-[var(--tone-ink-secondary)]">
                    {copy.fieldContactHandle}
                  </span>
                  <input
                    type="text"
                    className={`tone-field-surface ${errors.contact ? 'tone-field-invalid' : ''}`}
                    placeholder={
                      contactChannel === 'x'
                        ? copy.placeholderX
                        : contactChannel === 'whatsapp'
                        ? copy.placeholderWhatsApp
                        : copy.placeholderEmail
                    }
                    value={contactHandle}
                    onCompositionStart={() => setIsComposing(true)}
                    onCompositionEnd={() => setIsComposing(false)}
                    onChange={(e) => {
                      setContactHandle(e.target.value);
                      if (errors.contact && e.target.value.trim()) {
                        setErrors((prev) => ({ ...prev, contact: undefined }));
                      }
                    }}
                  />
                  {errors.contact && (
                    <span className="text-[12px] text-[var(--tone-destructive-ink)]">
                      {errors.contact}
                    </span>
                  )}
                </label>

                <label className="space-y-1.5 block sm:col-span-2">
                  <span className="text-[13px] font-medium text-[var(--tone-ink-secondary)]">
                    {copy.fieldNotes}
                  </span>
                  <textarea
                    rows={2}
                    className="tone-field-surface resize-y"
                    placeholder={copy.placeholderNotes}
                    value={notes}
                    onCompositionStart={() => setIsComposing(true)}
                    onCompositionEnd={() => setIsComposing(false)}
                    onChange={(e) => setNotes(e.target.value)}
                  />
                </label>
              </div>

              <div className="pt-1">
                <button
                  type="submit"
                  className="tone-btn tone-btn-primary w-full sm:w-auto min-w-[180px]"
                  disabled={submitting}
                >
                  <Send size={14} strokeWidth={1.5} aria-hidden="true" />
                  {submitting ? copy.submittingBooking : copy.submitBooking}
                </button>
              </div>
            </form>

            {/* Quote Estimator Summary */}
            <aside className="lg:col-span-5 tone-card-subtle p-5 sm:p-6 space-y-5">
              <div className="space-y-1">
                <h3 className="text-[16px] font-semibold text-[var(--tone-ink)]">
                  {copy.quoteSummaryTitle}
                </h3>
                <div className="text-[14px] text-[var(--tone-ink-secondary)] leading-relaxed">
                  {copy.quotePricingPolicy}
                </div>
              </div>

              <dl className="space-y-3 text-[14px] border-t border-[var(--tone-border)] pt-4">
                <div className="flex items-start justify-between gap-3">
                  <dt className="text-[var(--tone-ink-muted)]">{copy.fieldConcert}</dt>
                  <dd className="text-right font-medium text-[var(--tone-ink)]">
                    {concertTitle(selectedConcert)}
                  </dd>
                </div>
                <div className="flex items-start justify-between gap-3">
                  <dt className="text-[var(--tone-ink-muted)]">{copy.fieldRound}</dt>
                  <dd className="text-right font-medium text-[var(--tone-ink)]">
                    {roundLabel(activeRound)}
                  </dd>
                </div>
                <div className="flex items-start justify-between gap-3">
                  <dt className="text-[var(--tone-ink-muted)]">{copy.fieldZone}</dt>
                  <dd className="text-right font-medium text-[var(--tone-ink)]">
                    {activeZone}
                  </dd>
                </div>
                <div className="flex items-start justify-between gap-3">
                  <dt className="text-[var(--tone-ink-muted)]">{copy.quoteComplexityLabel}</dt>
                  <dd className="text-right text-[var(--tone-ink)] tone-tabular">
                    {copy.quoteComplexityHint(
                      qty,
                      activeRound?.round_type === 'presale',
                      region === 'abroad'
                    )}
                  </dd>
                </div>
                <div className="flex items-start justify-between gap-3">
                  <dt className="text-[var(--tone-ink-muted)]">{copy.quoteDemandLabel}</dt>
                  <dd
                    className="text-right font-medium tone-tabular"
                    style={{
                      color: isRoundHighDemand
                        ? 'var(--tone-warning-ink)'
                        : 'var(--tone-ink)',
                    }}
                  >
                    {!activeRound?.is_open
                      ? copy.roundClosed
                      : slotsLeft === 0
                      ? copy.roundFull
                      : `${
                          isRoundHighDemand
                            ? copy.quoteDemandHigh
                            : copy.quoteDemandStandard
                        } · ${copy.slotsLeftLabel(slotsLeft, activeRound.slot_limit)}`}
                  </dd>
                </div>
              </dl>

              <div className="space-y-2.5 pt-2 border-t border-[var(--tone-border)]">
                <a
                  href={getXProfileUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={handleOpenX}
                  className="tone-btn tone-btn-secondary w-full justify-between"
                >
                  <span className="inline-flex items-center gap-2">
                    <MessageCircle size={15} strokeWidth={1.5} aria-hidden="true" />
                    {copy.quoteAskX}
                  </span>
                  <ArrowRight size={14} strokeWidth={1.5} aria-hidden="true" />
                </a>
                <a
                  href={getWhatsAppUrl(inquiryMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="tone-btn tone-btn-secondary w-full justify-between"
                >
                  <span className="inline-flex items-center gap-2">
                    <MessageCircle size={15} strokeWidth={1.5} aria-hidden="true" />
                    {copy.quoteAskWhatsApp}
                  </span>
                  <ArrowRight size={14} strokeWidth={1.5} aria-hidden="true" />
                </a>
              </div>
            </aside>
          </div>
        )}
      </section>
    </div>
  );
}
