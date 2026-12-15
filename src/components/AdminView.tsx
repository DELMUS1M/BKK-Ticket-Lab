import { useMemo, useState } from 'react';
import { Lock, LogOut, Plus, Save } from 'lucide-react';
import type { CopyDict } from '../lib/i18n';
import { ADMIN_PASSCODE, isSupabaseConfigured } from '../lib/store';
import type {
  BookingRequest,
  BookingStatus,
  Concert,
  ConcertStatus,
  Locale,
  NewConcertPayload,
  SaleRound,
} from '../types';
import { BookingStatusLabel } from './StatusIcon';

interface AdminViewProps {
  locale: Locale;
  copy: CopyDict;
  concerts: Concert[];
  rounds: SaleRound[];
  bookings: BookingRequest[];
  unlocked: boolean;
  onUnlock: () => void;
  onLock: () => void;
  onUpdateBooking: (
    bookingId: string,
    patch: { status: BookingStatus; quote_note: string; appointment_at: string }
  ) => Promise<void>;
  onUpdateRound: (
    roundId: string,
    patch: { slot_limit: number; slots_taken: number; is_open: boolean }
  ) => Promise<void>;
  onAddConcert: (payload: NewConcertPayload) => Promise<void>;
  onNotify: (msg: string) => void;
}

type AdminTab = 'orders' | 'rounds' | 'shows';

const ALL_STATUSES: BookingStatus[] = [
  'requested',
  'confirmed',
  'quoted',
  'completed',
  'cancelled',
];

export function AdminView({
  locale,
  copy,
  concerts,
  rounds,
  bookings,
  unlocked,
  onUnlock,
  onLock,
  onUpdateBooking,
  onUpdateRound,
  onAddConcert,
  onNotify,
}: AdminViewProps) {
  const [passcode, setPasscode] = useState('');
  const [gateError, setGateError] = useState('');
  const [tab, setTab] = useState<AdminTab>('orders');
  const [statusFilter, setStatusFilter] = useState<BookingStatus | 'all'>('all');

  const [draftBookings, setDraftBookings] = useState<
    Record<string, { status: BookingStatus; quote_note: string; appointment_at: string }>
  >({});

  const [draftRounds, setDraftRounds] = useState<
    Record<string, { slot_limit: number; slots_taken: number; is_open: boolean }>
  >({});

  const [savingId, setSavingId] = useState<string | null>(null);

  // Add show form state
  const [titleEn, setTitleEn] = useState('');
  const [titleTh, setTitleTh] = useState('');
  const [artist, setArtist] = useState('');
  const [promoterTag, setPromoterTag] = useState('#iMeThailand');
  const [venueEn, setVenueEn] = useState('');
  const [venueTh, setVenueTh] = useState('');
  const [eventDate, setEventDate] = useState('2027-06-15');
  const [basePriceThb, setBasePriceThb] = useState(5500);
  const [zonesInput, setZonesInput] = useState('VIP Standing, Seated A, Seated B');
  const [showStatus, setShowStatus] = useState<ConcertStatus>('open');
  const [isFeatured, setIsFeatured] = useState(true);
  const [presaleStartsAt, setPresaleStartsAt] = useState('2027-01-10T10:00');
  const [generalStartsAt, setGeneralStartsAt] = useState('2027-01-11T10:00');
  const [presaleLimit, setPresaleLimit] = useState(15);
  const [generalLimit, setGeneralLimit] = useState(25);
  const [showError, setShowError] = useState('');
  const [addingShow, setAddingShow] = useState(false);

  const filteredBookings = useMemo(() => {
    if (statusFilter === 'all') return bookings;
    return bookings.filter((b) => b.status === statusFilter);
  }, [bookings, statusFilter]);

  const handleGateSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (passcode.trim() === ADMIN_PASSCODE) {
      setGateError('');
      setPasscode('');
      onUnlock();
    } else {
      setGateError(copy.adminGateError);
    }
  };

  const handleCreateShow = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!titleEn.trim() || !artist.trim() || !venueEn.trim()) {
      setShowError(copy.adminShowValidation);
      return;
    }
    setShowError('');
    setAddingShow(true);
    try {
      const zone_options = zonesInput
        .split(',')
        .map((z) => z.trim())
        .filter(Boolean);
      await onAddConcert({
        title_en: titleEn.trim(),
        title_th: titleTh.trim() || titleEn.trim(),
        artist: artist.trim(),
        promoter_tag: promoterTag.trim() || '#Bangkok',
        venue_en: venueEn.trim(),
        venue_th: venueTh.trim() || venueEn.trim(),
        event_date: eventDate,
        base_price_thb: basePriceThb,
        is_featured: isFeatured,
        zone_options,
        status: showStatus,
        presale_date_label: '',
        presale_starts_at: presaleStartsAt,
        presale_limit: presaleLimit,
        general_date_label: '',
        general_starts_at: generalStartsAt,
        general_limit: generalLimit,
      });
      setTitleEn('');
      setTitleTh('');
      setArtist('');
      setVenueEn('');
      setVenueTh('');
      onNotify(copy.adminShowAddedToast);
      setTab('rounds');
    } finally {
      setAddingShow(false);
    }
  };

  if (!unlocked) {
    return (
      <div className="tone-page py-12 max-w-sm">
        <form onSubmit={handleGateSubmit} className="tone-card p-6 space-y-4">
          <div className="flex items-center gap-2 text-[var(--tone-ink)]">
            <Lock size={16} strokeWidth={1.5} aria-hidden="true" />
            <h1 className="text-[18px] font-semibold tracking-[var(--tone-tracking-heading)]">
              {copy.adminGateTitle}
            </h1>
          </div>

          <label className="space-y-1.5 block">
            <span className="text-[13px] font-medium text-[var(--tone-ink-secondary)]">
              {copy.adminGateLabel}
            </span>
            <input
              type="password"
              value={passcode}
              onChange={(e) => {
                setPasscode(e.target.value);
                if (gateError) setGateError('');
              }}
              placeholder={copy.adminGatePlaceholder}
              className={`tone-field-surface ${gateError ? 'tone-field-invalid' : ''}`}
            />
            {gateError && (
              <span className="text-[12px] text-[var(--tone-destructive-ink)]">
                {gateError}
              </span>
            )}
          </label>

          <button type="submit" className="tone-btn tone-btn-primary w-full">
            {copy.adminGateUnlock}
          </button>

          <div className="text-[12px] text-[var(--tone-ink-muted)] font-[var(--tone-font-mono)]">
            {copy.adminGateHint}
          </div>
        </form>
      </div>
    );
  }

  return (
    <div className="tone-page py-8 sm:py-12 space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-3">
          <h1 className="text-[24px] font-semibold tracking-[var(--tone-tracking-display)] text-[var(--tone-ink)]">
            {copy.navAdmin}
          </h1>
          <span className="text-[12px] text-[var(--tone-ink-muted)]">
            {isSupabaseConfigured ? copy.adminDbModeSupabase : copy.adminDbModeLocal}
          </span>
        </div>

        <button type="button" onClick={onLock} className="tone-btn tone-btn-ghost">
          <LogOut size={14} strokeWidth={1.5} aria-hidden="true" />
          {copy.adminLock}
        </button>
      </div>

      {/* Horizontal glass-droplet tab switcher */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="tone-switcher overflow-x-auto tone-no-scrollbar" role="tablist">
          {(['orders', 'rounds', 'shows'] as AdminTab[]).map((t) => {
            const active = tab === t;
            const label =
              t === 'orders'
                ? copy.adminTabOrders
                : t === 'rounds'
                ? copy.adminTabRounds
                : copy.adminTabShows;
            return (
              <button
                key={t}
                type="button"
                role="tab"
                aria-selected={active}
                data-state={active ? 'active' : 'inactive'}
                onClick={() => setTab(t)}
                className={`tone-switcher-item ${active ? 'tone-glass-pill-active' : ''}`}
              >
                {label}
              </button>
            );
          })}
        </div>

        {tab === 'orders' && (
          <div className="flex items-center gap-2 overflow-x-auto tone-no-scrollbar">
            <select
              aria-label={copy.adminOrderStatus}
              className="tone-field-surface !w-auto min-w-[140px]"
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value as BookingStatus | 'all')}
            >
              <option value="all">{copy.adminFilterAll}</option>
              {ALL_STATUSES.map((s) => (
                <option key={s} value={s}>
                  {copy.bookingStatusLabel[s]}
                </option>
              ))}
            </select>
          </div>
        )}
      </div>

      {tab === 'orders' ? (
        <div className="space-y-3">
          {filteredBookings.length === 0 ? (
            <div className="tone-card-subtle p-8 text-center text-[14px] text-[var(--tone-ink-muted)]">
              {copy.adminEmptyOrders}
            </div>
          ) : (
            filteredBookings.map((booking) => {
              const concert = concerts.find((c) => c.id === booking.concert_id);
              const round = rounds.find((r) => r.id === booking.round_id);
              const draft = draftBookings[booking.id] || {
                status: booking.status,
                quote_note: booking.quote_note,
                appointment_at: booking.appointment_at,
              };

              return (
                <article key={booking.id} className="tone-card p-5 space-y-4">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div className="space-y-1">
                      <div className="flex flex-wrap items-center gap-3">
                        <span className="font-[var(--tone-font-mono)] text-[14px] font-medium text-[var(--tone-ink)]">
                          {booking.reference_code}
                        </span>
                        <BookingStatusLabel
                          status={draft.status}
                          label={copy.bookingStatusLabel[draft.status]}
                        />
                      </div>
                      <div className="text-[14px] font-medium text-[var(--tone-ink)]">
                        {booking.customer_name} ·{' '}
                        <span className="font-normal text-[var(--tone-ink-secondary)]">
                          {booking.contact_channel.toUpperCase()} {booking.contact_handle}
                        </span>
                      </div>
                      <div className="text-[13px] text-[var(--tone-ink-muted)] tone-tabular">
                        {concert
                          ? locale === 'th'
                            ? concert.title_th
                            : concert.title_en
                          : booking.concert_id}{' '}
                        ·{' '}
                        {round
                          ? locale === 'th'
                            ? round.label_th
                            : round.label_en
                          : booking.round_id}{' '}
                        · {booking.preferred_zone} · {copy.ticketsUnit(booking.ticket_qty)}
                      </div>
                    </div>

                    <button
                      type="button"
                      disabled={savingId === booking.id}
                      onClick={async () => {
                        setSavingId(booking.id);
                        try {
                          await onUpdateBooking(booking.id, draft);
                          onNotify(copy.adminSavedToast);
                        } finally {
                          setSavingId(null);
                        }
                      }}
                      className="tone-btn tone-btn-primary shrink-0"
                    >
                      <Save size={14} strokeWidth={1.5} aria-hidden="true" />
                      {copy.adminSave}
                    </button>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-12 gap-3 pt-3 border-t border-[var(--tone-border)]">
                    <label className="md:col-span-3 space-y-1 block">
                      <span className="text-[12px] text-[var(--tone-ink-muted)]">
                        {copy.adminOrderStatus}
                      </span>
                      <select
                        className="tone-field-surface"
                        value={draft.status}
                        onChange={(e) =>
                          setDraftBookings((prev) => ({
                            ...prev,
                            [booking.id]: {
                              ...draft,
                              status: e.target.value as BookingStatus,
                            },
                          }))
                        }
                      >
                        {ALL_STATUSES.map((s) => (
                          <option key={s} value={s}>
                            {copy.bookingStatusLabel[s]}
                          </option>
                        ))}
                      </select>
                    </label>

                    <label className="md:col-span-4 space-y-1 block">
                      <span className="text-[12px] text-[var(--tone-ink-muted)]">
                        {copy.adminOrderAppointment}
                      </span>
                      <input
                        type="text"
                        className="tone-field-surface tone-tabular"
                        value={draft.appointment_at}
                        placeholder="20 Dec 2026 · 09:40 ICT"
                        onChange={(e) =>
                          setDraftBookings((prev) => ({
                            ...prev,
                            [booking.id]: { ...draft, appointment_at: e.target.value },
                          }))
                        }
                      />
                    </label>

                    <label className="md:col-span-5 space-y-1 block">
                      <span className="text-[12px] text-[var(--tone-ink-muted)]">
                        {copy.adminOrderQuoteNote}
                      </span>
                      <input
                        type="text"
                        className="tone-field-surface"
                        value={draft.quote_note}
                        onChange={(e) =>
                          setDraftBookings((prev) => ({
                            ...prev,
                            [booking.id]: { ...draft, quote_note: e.target.value },
                          }))
                        }
                      />
                    </label>
                  </div>
                </article>
              );
            })
          )}
        </div>
      ) : tab === 'rounds' ? (
        <div className="space-y-3">
          {rounds.map((round) => {
            const concert = concerts.find((c) => c.id === round.concert_id);
            const draft = draftRounds[round.id] || {
              slot_limit: round.slot_limit,
              slots_taken: round.slots_taken,
              is_open: round.is_open,
            };

            return (
              <div key={round.id} className="tone-card p-5 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <div className="text-[15px] font-medium text-[var(--tone-ink)]">
                      {concert
                        ? locale === 'th'
                          ? concert.title_th
                          : concert.title_en
                        : round.concert_id}
                    </div>
                    <div className="text-[13px] text-[var(--tone-ink-secondary)] tone-tabular">
                      {locale === 'th' ? round.label_th : round.label_en} · {round.sale_date}
                    </div>
                  </div>

                  <button
                    type="button"
                    disabled={savingId === round.id}
                    onClick={async () => {
                      setSavingId(round.id);
                      try {
                        await onUpdateRound(round.id, draft);
                        onNotify(copy.adminSavedToast);
                      } finally {
                        setSavingId(null);
                      }
                    }}
                    className="tone-btn tone-btn-primary"
                  >
                    <Save size={14} strokeWidth={1.5} aria-hidden="true" />
                    {copy.adminSave}
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-3 border-t border-[var(--tone-border)]">
                  <label className="space-y-1 block">
                    <span className="text-[12px] text-[var(--tone-ink-muted)]">
                      {copy.adminSlotLimit}
                    </span>
                    <input
                      type="number"
                      min={0}
                      className="tone-field-surface tone-tabular"
                      value={draft.slot_limit}
                      onChange={(e) =>
                        setDraftRounds((prev) => ({
                          ...prev,
                          [round.id]: { ...draft, slot_limit: Number(e.target.value) },
                        }))
                      }
                    />
                  </label>

                  <label className="space-y-1 block">
                    <span className="text-[12px] text-[var(--tone-ink-muted)]">
                      {copy.adminSlotsTaken}
                    </span>
                    <input
                      type="number"
                      min={0}
                      className="tone-field-surface tone-tabular"
                      value={draft.slots_taken}
                      onChange={(e) =>
                        setDraftRounds((prev) => ({
                          ...prev,
                          [round.id]: { ...draft, slots_taken: Number(e.target.value) },
                        }))
                      }
                    />
                  </label>

                  <div className="space-y-1">
                    <span className="text-[12px] text-[var(--tone-ink-muted)] block">
                      {copy.adminToggleOpen}
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        setDraftRounds((prev) => ({
                          ...prev,
                          [round.id]: { ...draft, is_open: !draft.is_open },
                        }))
                      }
                      className="tone-btn tone-btn-secondary w-full"
                    >
                      {draft.is_open ? copy.adminRoundOpen : copy.adminRoundClosed}
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <form onSubmit={handleCreateShow} className="tone-card p-5 sm:p-6 space-y-5 max-w-2xl">
          <h2 className="text-[18px] font-semibold tracking-[var(--tone-tracking-heading)] text-[var(--tone-ink)]">
            {copy.adminAddShowTitle}
          </h2>

          {showError && (
            <div className="text-[13px] text-[var(--tone-destructive-ink)]">{showError}</div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <label className="space-y-1.5 block">
              <span className="text-[13px] font-medium text-[var(--tone-ink-secondary)]">
                {copy.adminShowTitleEn}
              </span>
              <input
                type="text"
                className="tone-field-surface"
                value={titleEn}
                onChange={(e) => setTitleEn(e.target.value)}
                placeholder="BLACKPINK WORLD TOUR in Bangkok"
              />
            </label>

            <label className="space-y-1.5 block">
              <span className="text-[13px] font-medium text-[var(--tone-ink-secondary)]">
                {copy.adminShowTitleTh}
              </span>
              <input
                type="text"
                className="tone-field-surface"
                value={titleTh}
                onChange={(e) => setTitleTh(e.target.value)}
                placeholder="BLACKPINK WORLD TOUR in Bangkok"
              />
            </label>

            <label className="space-y-1.5 block">
              <span className="text-[13px] font-medium text-[var(--tone-ink-secondary)]">
                {copy.adminShowArtist}
              </span>
              <input
                type="text"
                className="tone-field-surface"
                value={artist}
                onChange={(e) => setArtist(e.target.value)}
                placeholder="BLACKPINK"
              />
            </label>

            <label className="space-y-1.5 block">
              <span className="text-[13px] font-medium text-[var(--tone-ink-secondary)]">
                {copy.adminShowPromoter}
              </span>
              <input
                type="text"
                className="tone-field-surface"
                value={promoterTag}
                onChange={(e) => setPromoterTag(e.target.value)}
                placeholder="#LiveNationTero"
              />
            </label>

            <label className="space-y-1.5 block">
              <span className="text-[13px] font-medium text-[var(--tone-ink-secondary)]">
                {copy.adminShowVenueEn}
              </span>
              <input
                type="text"
                className="tone-field-surface"
                value={venueEn}
                onChange={(e) => setVenueEn(e.target.value)}
                placeholder="IMPACT Arena"
              />
            </label>

            <label className="space-y-1.5 block">
              <span className="text-[13px] font-medium text-[var(--tone-ink-secondary)]">
                {copy.adminShowVenueTh}
              </span>
              <input
                type="text"
                className="tone-field-surface"
                value={venueTh}
                onChange={(e) => setVenueTh(e.target.value)}
                placeholder="อิมแพ็ค อารีน่า"
              />
            </label>

            <label className="space-y-1.5 block">
              <span className="text-[13px] font-medium text-[var(--tone-ink-secondary)]">
                {copy.adminShowDate}
              </span>
              <input
                type="date"
                className="tone-field-surface tone-tabular"
                value={eventDate}
                onChange={(e) => setEventDate(e.target.value)}
              />
            </label>

            <label className="space-y-1.5 block">
              <span className="text-[13px] font-medium text-[var(--tone-ink-secondary)]">
                {copy.adminShowStatus}
              </span>
              <select
                className="tone-field-surface"
                value={showStatus}
                onChange={(e) => setShowStatus(e.target.value as ConcertStatus)}
              >
                <option value="open">{copy.statusOpen}</option>
                <option value="soon">{copy.statusSoon}</option>
                <option value="closed">{copy.statusClosed}</option>
              </select>
            </label>

            <label className="space-y-1.5 block">
              <span className="text-[13px] font-medium text-[var(--tone-ink-secondary)]">
                {copy.adminShowBasePrice}
              </span>
              <input
                type="number"
                min={1000}
                step={100}
                className="tone-field-surface tone-tabular"
                value={basePriceThb}
                onChange={(e) => setBasePriceThb(Number(e.target.value))}
              />
            </label>

            <label className="space-y-1.5 block">
              <span className="text-[13px] font-medium text-[var(--tone-ink-secondary)]">
                {copy.adminShowZones}
              </span>
              <input
                type="text"
                className="tone-field-surface"
                value={zonesInput}
                onChange={(e) => setZonesInput(e.target.value)}
                placeholder={copy.adminShowZonesHint}
              />
            </label>

            <label className="space-y-1.5 block">
              <span className="text-[13px] font-medium text-[var(--tone-ink-secondary)]">
                {copy.adminPresaleStartsAt}
              </span>
              <input
                type="datetime-local"
                className="tone-field-surface tone-tabular"
                value={presaleStartsAt}
                onChange={(e) => setPresaleStartsAt(e.target.value)}
              />
            </label>

            <label className="space-y-1.5 block">
              <span className="text-[13px] font-medium text-[var(--tone-ink-secondary)]">
                {copy.adminPresaleLimit}
              </span>
              <input
                type="number"
                min={0}
                className="tone-field-surface tone-tabular"
                value={presaleLimit}
                onChange={(e) => setPresaleLimit(Number(e.target.value))}
              />
            </label>

            <label className="space-y-1.5 block">
              <span className="text-[13px] font-medium text-[var(--tone-ink-secondary)]">
                {copy.adminGeneralStartsAt}
              </span>
              <input
                type="datetime-local"
                className="tone-field-surface tone-tabular"
                value={generalStartsAt}
                onChange={(e) => setGeneralStartsAt(e.target.value)}
              />
            </label>

            <label className="space-y-1.5 block">
              <span className="text-[13px] font-medium text-[var(--tone-ink-secondary)]">
                {copy.adminGeneralLimit}
              </span>
              <input
                type="number"
                min={0}
                className="tone-field-surface tone-tabular"
                value={generalLimit}
                onChange={(e) => setGeneralLimit(Number(e.target.value))}
              />
            </label>

            <label className="inline-flex items-center gap-2.5 sm:col-span-2 pt-1 cursor-pointer">
              <input
                type="checkbox"
                checked={isFeatured}
                onChange={(e) => setIsFeatured(e.target.checked)}
                className="w-4 h-4 accent-[var(--tone-primary)]"
              />
              <span className="text-[14px] text-[var(--tone-ink)]">
                {copy.adminShowFeatured}
              </span>
            </label>
          </div>

          <button
            type="submit"
            disabled={addingShow}
            className="tone-btn tone-btn-primary"
          >
            <Plus size={15} strokeWidth={1.5} aria-hidden="true" />
            {copy.adminAddShowSubmit}
          </button>
        </form>
      )}
    </div>
  );
}
