import type {
  BookingRequest,
  BookingStatus,
  Concert,
  Locale,
  NewBookingPayload,
  NewConcertPayload,
  SaleRound,
} from '../types';

const STORAGE_KEY_CONCERTS = 'bkk_tp_concerts_v3';
const STORAGE_KEY_ROUNDS = 'bkk_tp_rounds_v3';
const STORAGE_KEY_BOOKINGS = 'bkk_tp_bookings_v3';

export const THB_PER_USD = 34;

export function getZonePriceThb(basePriceThb: number, zoneOptions: string[], selectedZone: string): number {
  const idx = Math.max(0, zoneOptions.indexOf(selectedZone));
  // Subtle tier offset around the base price (~5,500 THB range)
  const offsets = [600, 0, -400, -700];
  const offset = offsets[idx] ?? -700;
  return Math.max(1500, Math.round((basePriceThb + offset) / 100) * 100);
}

export function formatPrice(amountThb: number, locale: Locale): string {
  if (locale === 'th') {
    return `${new Intl.NumberFormat('th-TH').format(Math.round(amountThb))}฿`;
  }
  const usd = Math.round(amountThb / THB_PER_USD);
  return `$${new Intl.NumberFormat('en-US').format(usd)}`;
}

const SUPABASE_URL = (import.meta.env.VITE_SUPABASE_URL as string | undefined)?.trim() || '';
const SUPABASE_ANON_KEY =
  (import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined)?.trim() || '';

export const X_HANDLE = (
  (import.meta.env.VITE_X_HANDLE as string | undefined)?.trim() || 'erin_wang3'
).replace(/^@/, '');

export const WHATSAPP_NUMBER =
  (import.meta.env.VITE_WHATSAPP_NUMBER as string | undefined)?.trim() || '254798169183';

export const ADMIN_PASSCODE =
  (import.meta.env.VITE_ADMIN_PASSCODE as string | undefined)?.trim() || 'bkk2026';

export const isSupabaseConfigured = Boolean(SUPABASE_URL && SUPABASE_ANON_KEY);

const SEED_CONCERTS: Concert[] = [
  {
    id: 'concert-taeyeon-fly',
    slug: 'taeyeon-fly-bangkok',
    title_en: 'TAEYEON CONCERT – F.L.Y. in Bangkok',
    title_th: 'TAEYEON CONCERT – F.L.Y. in Bangkok',
    artist: 'TAEYEON',
    promoter_tag: '#iMeThailand',
    venue_en: 'IMPACT Arena, Muang Thong Thani',
    venue_th: 'อิมแพ็ค อารีน่า เมืองทองธานี',
    event_date: '2027-02-20',
    base_price_thb: 5500,
    is_featured: true,
    zone_options: ['VIP Standing', 'Seated Tier A', 'Seated Tier B', 'Upper Deck'],
    status: 'open',
  },
  {
    id: 'concert-day6-bkk',
    slug: 'day6-forever-young-bangkok',
    title_en: 'DAY6 3RD WORLD TOUR in Bangkok',
    title_th: 'DAY6 3RD WORLD TOUR in Bangkok',
    artist: 'DAY6',
    promoter_tag: '#LiveNationTero',
    venue_en: 'UOB LIVE, Emsphere',
    venue_th: 'ยูโอบี ไลฟ์ เอ็มสเฟียร์',
    event_date: '2027-03-14',
    base_price_thb: 5200,
    is_featured: true,
    zone_options: ['VIP Soundcheck', 'Standing A', 'Seated Tier B', 'Seated Tier C'],
    status: 'open',
  },
  {
    id: 'concert-svt-bkk',
    slug: 'seventeen-right-here-bangkok',
    title_en: 'SEVENTEEN RIGHT HERE in Bangkok',
    title_th: 'SEVENTEEN RIGHT HERE in Bangkok',
    artist: 'SEVENTEEN',
    promoter_tag: '#LiveNationTero',
    venue_en: 'Rajamangala National Stadium',
    venue_th: 'สนามราชมังคลากีฬาสถาน',
    event_date: '2027-03-28',
    base_price_thb: 5900,
    is_featured: true,
    zone_options: ['VIP Standing', 'Floor Seated', 'Lower Bowl A', 'Upper Bowl B'],
    status: 'open',
  },
  {
    id: 'concert-iu-bkk',
    slug: 'iu-her-encore-bangkok',
    title_en: 'IU ENCORE CONCERT in Bangkok',
    title_th: 'IU ENCORE CONCERT in Bangkok',
    artist: 'IU',
    promoter_tag: '#iMeThailand',
    venue_en: 'IMPACT Challenger Hall 1',
    venue_th: 'อิมแพ็ค ชาเลนเจอร์ ฮอลล์ 1',
    event_date: '2027-04-12',
    base_price_thb: 5600,
    is_featured: false,
    zone_options: ['VIP Seated', 'Tier A', 'Tier B', 'Tier C'],
    status: 'open',
  },
  {
    id: 'concert-gidle-bkk',
    slug: 'gidle-idol-bangkok',
    title_en: '(G)I-DLE WORLD TOUR in Bangkok',
    title_th: '(G)I-DLE WORLD TOUR in Bangkok',
    artist: 'GIDLE',
    promoter_tag: '#SMTrue',
    venue_en: 'Queen Sirikit National Convention Center',
    venue_th: 'ศูนย์การประชุมแห่งชาติสิริกิติ์',
    event_date: '2027-04-26',
    base_price_thb: 5100,
    is_featured: false,
    zone_options: ['VIP Package', 'Zone A', 'Zone B', 'Zone C'],
    status: 'open',
  },
  {
    id: 'concert-aespa-bkk',
    slug: 'aespa-synk-bangkok',
    title_en: 'aespa LIVE TOUR in Bangkok',
    title_th: 'aespa LIVE TOUR in Bangkok',
    artist: 'aespa',
    promoter_tag: '#SMTrue',
    venue_en: 'Thunder Dome Stadium',
    venue_th: 'ธันเดอร์โดม สเตเดียม',
    event_date: '2027-05-09',
    base_price_thb: 5400,
    is_featured: false,
    zone_options: ['Floor VIP', 'Zone A Seated', 'Zone B Seated', 'Zone C Seated'],
    status: 'soon',
  },
];

const SEED_ROUNDS: SaleRound[] = [
  {
    id: 'round-tyn-pre',
    concert_id: 'concert-taeyeon-fly',
    round_type: 'presale',
    label_en: 'Pre-sale Round',
    label_th: 'รอบพรีเซล (Pre-sale)',
    sale_date: '20 Dec 2026 · 10:00 ICT',
    sale_starts_at: '2026-12-20T03:00:00.000Z',
    slot_limit: 15,
    slots_taken: 11,
    is_open: true,
  },
  {
    id: 'round-tyn-gen',
    concert_id: 'concert-taeyeon-fly',
    round_type: 'general',
    label_en: 'General Sale',
    label_th: 'รอบทั่วไป (General)',
    sale_date: '21 Dec 2026 · 10:00 ICT',
    sale_starts_at: '2026-12-21T03:00:00.000Z',
    slot_limit: 25,
    slots_taken: 14,
    is_open: true,
  },
  {
    id: 'round-d6-pre',
    concert_id: 'concert-day6-bkk',
    round_type: 'presale',
    label_en: 'Member Pre-sale',
    label_th: 'รอบสมาชิก (Pre-sale)',
    sale_date: '27 Dec 2026 · 10:00 ICT',
    sale_starts_at: '2026-12-27T03:00:00.000Z',
    slot_limit: 12,
    slots_taken: 7,
    is_open: true,
  },
  {
    id: 'round-d6-gen',
    concert_id: 'concert-day6-bkk',
    round_type: 'general',
    label_en: 'General Sale',
    label_th: 'รอบทั่วไป (General)',
    sale_date: '28 Dec 2026 · 10:00 ICT',
    sale_starts_at: '2026-12-28T03:00:00.000Z',
    slot_limit: 20,
    slots_taken: 9,
    is_open: true,
  },
  {
    id: 'round-svt-pre',
    concert_id: 'concert-svt-bkk',
    round_type: 'presale',
    label_en: 'CARAT Pre-sale',
    label_th: 'รอบ CARAT (Pre-sale)',
    sale_date: '04 Jan 2027 · 10:00 ICT',
    sale_starts_at: '2027-01-04T03:00:00.000Z',
    slot_limit: 18,
    slots_taken: 13,
    is_open: true,
  },
  {
    id: 'round-svt-gen',
    concert_id: 'concert-svt-bkk',
    round_type: 'general',
    label_en: 'General Sale',
    label_th: 'รอบทั่วไป (General)',
    sale_date: '05 Jan 2027 · 10:00 ICT',
    sale_starts_at: '2027-01-05T03:00:00.000Z',
    slot_limit: 30,
    slots_taken: 16,
    is_open: true,
  },
  {
    id: 'round-iu-pre',
    concert_id: 'concert-iu-bkk',
    round_type: 'presale',
    label_en: 'Fanclub Pre-sale',
    label_th: 'รอบแฟนคลับ (Pre-sale)',
    sale_date: '14 Jan 2027 · 10:00 ICT',
    sale_starts_at: '2027-01-14T03:00:00.000Z',
    slot_limit: 14,
    slots_taken: 6,
    is_open: true,
  },
  {
    id: 'round-iu-gen',
    concert_id: 'concert-iu-bkk',
    round_type: 'general',
    label_en: 'General Sale',
    label_th: 'รอบทั่วไป (General)',
    sale_date: '15 Jan 2027 · 10:00 ICT',
    sale_starts_at: '2027-01-15T03:00:00.000Z',
    slot_limit: 22,
    slots_taken: 8,
    is_open: true,
  },
  {
    id: 'round-gidle-pre',
    concert_id: 'concert-gidle-bkk',
    round_type: 'presale',
    label_en: 'Neverland Pre-sale',
    label_th: 'รอบแฟนคลับ (Pre-sale)',
    sale_date: '22 Jan 2027 · 10:00 ICT',
    sale_starts_at: '2027-01-22T03:00:00.000Z',
    slot_limit: 12,
    slots_taken: 4,
    is_open: true,
  },
  {
    id: 'round-gidle-gen',
    concert_id: 'concert-gidle-bkk',
    round_type: 'general',
    label_en: 'General Sale',
    label_th: 'รอบทั่วไป (General)',
    sale_date: '23 Jan 2027 · 10:00 ICT',
    sale_starts_at: '2027-01-23T03:00:00.000Z',
    slot_limit: 20,
    slots_taken: 5,
    is_open: true,
  },
  {
    id: 'round-aes-pre',
    concert_id: 'concert-aespa-bkk',
    round_type: 'presale',
    label_en: 'Fanclub Pre-sale',
    label_th: 'รอบแฟนคลับ (Pre-sale)',
    sale_date: '02 Feb 2027 · 10:00 ICT',
    sale_starts_at: '2027-02-02T03:00:00.000Z',
    slot_limit: 10,
    slots_taken: 0,
    is_open: false,
  },
  {
    id: 'round-aes-gen',
    concert_id: 'concert-aespa-bkk',
    round_type: 'general',
    label_en: 'General Sale',
    label_th: 'รอบทั่วไป (General)',
    sale_date: '03 Feb 2027 · 10:00 ICT',
    sale_starts_at: '2027-02-03T03:00:00.000Z',
    slot_limit: 20,
    slots_taken: 0,
    is_open: false,
  },
];

const SEED_BOOKINGS: BookingRequest[] = [
  {
    id: 'bk-seed-042',
    reference_code: 'Q-TYN-042',
    concert_id: 'concert-taeyeon-fly',
    round_id: 'round-tyn-pre',
    customer_name: 'Nicha Wongsuwan',
    region: 'thailand',
    contact_channel: 'x',
    contact_handle: '@nicha_w',
    preferred_zone: 'VIP Standing',
    ticket_qty: 2,
    payment_method: 'credit_card_press',
    notes: 'Backup zone: Seated Tier A',
    total_price_thb: 12200,
    card_brand: 'visa',
    card_last4: '4242',
    status: 'confirmed',
    quote_note: 'Slot confirmed. Quote sent via X DM for Pre-sale round.',
    appointment_at: '20 Dec 2026 · 09:40 ICT',
    created_at: '2026-12-10T04:15:00.000Z',
  },
  {
    id: 'bk-seed-043',
    reference_code: 'Q-TYN-043',
    concert_id: 'concert-taeyeon-fly',
    round_id: 'round-tyn-gen',
    customer_name: 'Kenji Takahashi',
    region: 'abroad',
    contact_channel: 'whatsapp',
    contact_handle: '+81 90 1234 5678',
    preferred_zone: 'Seated Tier A',
    ticket_qty: 1,
    payment_method: 'bank_transfer_after',
    total_price_thb: 5500,
    card_brand: 'mastercard',
    card_last4: '5100',
    notes: 'Flying in from Osaka',
    status: 'quoted',
    quote_note: 'International credit card press fee shared on WhatsApp.',
    appointment_at: '21 Dec 2026 · 09:30 ICT',
    created_at: '2026-12-11T08:20:00.000Z',
  },
];

function readLocal<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function writeLocal<T>(key: string, value: T): void {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // ignore quota issues
  }
}

async function supabaseFetch<T>(path: string, init?: RequestInit): Promise<T> {
  const res = await fetch(`${SUPABASE_URL}/rest/v1/${path}`, {
    ...init,
    headers: {
      apikey: SUPABASE_ANON_KEY,
      Authorization: `Bearer ${SUPABASE_ANON_KEY}`,
      'Content-Type': 'application/json',
      Prefer: 'return=representation',
      ...(init?.headers || {}),
    },
  });
  if (!res.ok) {
    throw new Error(`Supabase request failed (${res.status})`);
  }
  return (await res.json()) as T;
}

export async function loadInitialData(): Promise<{
  concerts: Concert[];
  rounds: SaleRound[];
  bookings: BookingRequest[];
}> {
  if (isSupabaseConfigured) {
    const [concerts, rounds, bookings] = await Promise.all([
      supabaseFetch<Concert[]>('concerts?select=*&order=is_featured.desc,event_date.asc'),
      supabaseFetch<SaleRound[]>('sale_rounds?select=*&order=round_type.desc,id.asc'),
      supabaseFetch<BookingRequest[]>('booking_requests?select=*&order=created_at.desc'),
    ]);
    return { concerts, rounds, bookings };
  }

  const concerts = readLocal<Concert[]>(STORAGE_KEY_CONCERTS, SEED_CONCERTS);
  const rounds = readLocal<SaleRound[]>(STORAGE_KEY_ROUNDS, SEED_ROUNDS);
  const bookings = readLocal<BookingRequest[]>(STORAGE_KEY_BOOKINGS, SEED_BOOKINGS);

  if (!localStorage.getItem(STORAGE_KEY_CONCERTS)) writeLocal(STORAGE_KEY_CONCERTS, concerts);
  if (!localStorage.getItem(STORAGE_KEY_ROUNDS)) writeLocal(STORAGE_KEY_ROUNDS, rounds);
  if (!localStorage.getItem(STORAGE_KEY_BOOKINGS)) writeLocal(STORAGE_KEY_BOOKINGS, bookings);

  return { concerts, rounds, bookings };
}

function generateReferenceCode(concert: Concert | undefined, existingCount: number): string {
  const prefix = (concert?.artist || 'BKK')
    .replace(/[^A-Za-z]/g, '')
    .toUpperCase()
    .slice(0, 3)
    .padEnd(3, 'X');
  const seq = String(44 + existingCount).padStart(3, '0');
  const rand = Math.floor(10 + Math.random() * 89);
  return `Q-${prefix}-${seq}${existingCount > 20 ? rand : ''}`;
}

export async function createBookingRequest(
  payload: NewBookingPayload,
  concert: Concert | undefined,
  currentRounds: SaleRound[],
  currentBookings: BookingRequest[]
): Promise<{ booking: BookingRequest; updatedRounds: SaleRound[] }> {
  const reference_code = generateReferenceCode(concert, currentBookings.length);
  const newBooking: BookingRequest = {
    id: `bk-${Date.now()}`,
    reference_code,
    ...payload,
    status: payload.card_last4 ? 'confirmed' : 'requested',
    quote_note: payload.card_last4
      ? `${(payload.card_brand || 'visa').toUpperCase()} •••• ${payload.card_last4}`
      : '',
    appointment_at: '',
    created_at: new Date().toISOString(),
  };

  const targetRound = currentRounds.find((r) => r.id === payload.round_id);
  const nextTaken = targetRound ? Math.min(targetRound.slot_limit, targetRound.slots_taken + 1) : 0;

  if (isSupabaseConfigured) {
    const [inserted] = await supabaseFetch<BookingRequest[]>('booking_requests', {
      method: 'POST',
      body: JSON.stringify({
        reference_code: newBooking.reference_code,
        concert_id: newBooking.concert_id,
        round_id: newBooking.round_id,
        customer_name: newBooking.customer_name,
        region: newBooking.region,
        contact_channel: newBooking.contact_channel,
        contact_handle: newBooking.contact_handle,
        preferred_zone: newBooking.preferred_zone,
        ticket_qty: newBooking.ticket_qty,
        payment_method: newBooking.payment_method,
        notes: newBooking.notes,
        status: 'requested',
      }),
    });
    if (targetRound) {
      await supabaseFetch<SaleRound[]>(`sale_rounds?id=eq.${encodeURIComponent(targetRound.id)}`, {
        method: 'PATCH',
        body: JSON.stringify({ slots_taken: nextTaken }),
      });
    }
    const updatedRounds = currentRounds.map((r) =>
      r.id === payload.round_id ? { ...r, slots_taken: nextTaken } : r
    );
    return { booking: inserted || newBooking, updatedRounds };
  }

  const updatedBookings = [newBooking, ...currentBookings];
  const updatedRounds = currentRounds.map((r) =>
    r.id === payload.round_id ? { ...r, slots_taken: nextTaken } : r
  );
  writeLocal(STORAGE_KEY_BOOKINGS, updatedBookings);
  writeLocal(STORAGE_KEY_ROUNDS, updatedRounds);
  return { booking: newBooking, updatedRounds };
}

export async function createConcertAndRounds(
  payload: NewConcertPayload,
  currentConcerts: Concert[],
  currentRounds: SaleRound[]
): Promise<{ concerts: Concert[]; rounds: SaleRound[] }> {
  const slugBase = payload.title_en
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
  const stamp = Date.now().toString(36);
  const concertId = `concert-${slugBase.slice(0, 20) || 'show'}-${stamp}`;

  const newConcert: Concert = {
    id: concertId,
    slug: `${slugBase || 'show'}-${stamp}`,
    title_en: payload.title_en.trim(),
    title_th: payload.title_th.trim() || payload.title_en.trim(),
    artist: payload.artist.trim(),
    promoter_tag: payload.promoter_tag.trim() || '#Bangkok',
    venue_en: payload.venue_en.trim(),
    venue_th: payload.venue_th.trim() || payload.venue_en.trim(),
    event_date: payload.event_date,
    base_price_thb: Math.max(1000, Number(payload.base_price_thb) || 5500),
    is_featured: payload.is_featured,
    zone_options: payload.zone_options.length > 0 ? payload.zone_options : ['VIP', 'Standard'],
    status: payload.status,
  };

  const formatLabel = (iso: string, fallback: string) => {
    if (fallback.trim()) return fallback.trim();
    if (!iso) return 'TBA';
    const d = new Date(iso);
    if (Number.isNaN(d.getTime())) return iso;
    return `${d.toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' })} · ${d.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' })}`;
  };

  const preRound: SaleRound = {
    id: `round-${stamp}-pre`,
    concert_id: concertId,
    round_type: 'presale',
    label_en: 'Pre-sale Round',
    label_th: 'รอบพรีเซล (Pre-sale)',
    sale_date: formatLabel(payload.presale_starts_at, payload.presale_date_label),
    sale_starts_at: payload.presale_starts_at ? new Date(payload.presale_starts_at).toISOString() : undefined,
    slot_limit: Math.max(0, payload.presale_limit),
    slots_taken: 0,
    is_open: payload.status === 'open',
  };

  const genRound: SaleRound = {
    id: `round-${stamp}-gen`,
    concert_id: concertId,
    round_type: 'general',
    label_en: 'General Sale',
    label_th: 'รอบทั่วไป (General)',
    sale_date: formatLabel(payload.general_starts_at, payload.general_date_label),
    sale_starts_at: payload.general_starts_at ? new Date(payload.general_starts_at).toISOString() : undefined,
    slot_limit: Math.max(0, payload.general_limit),
    slots_taken: 0,
    is_open: payload.status === 'open',
  };

  if (isSupabaseConfigured) {
    await supabaseFetch<Concert[]>('concerts', {
      method: 'POST',
      body: JSON.stringify(newConcert),
    });
    await supabaseFetch<SaleRound[]>('sale_rounds', {
      method: 'POST',
      body: JSON.stringify([preRound, genRound]),
    });
  }

  const concerts = [newConcert, ...currentConcerts];
  const rounds = [preRound, genRound, ...currentRounds];
  if (!isSupabaseConfigured) {
    writeLocal(STORAGE_KEY_CONCERTS, concerts);
    writeLocal(STORAGE_KEY_ROUNDS, rounds);
  }
  return { concerts, rounds };
}

export async function updateBookingAdmin(
  bookingId: string,
  patch: { status: BookingStatus; quote_note: string; appointment_at: string },
  currentBookings: BookingRequest[]
): Promise<BookingRequest[]> {
  if (isSupabaseConfigured) {
    await supabaseFetch<BookingRequest[]>(
      `booking_requests?id=eq.${encodeURIComponent(bookingId)}`,
      {
        method: 'PATCH',
        body: JSON.stringify(patch),
      }
    );
  }
  const updated = currentBookings.map((b) => (b.id === bookingId ? { ...b, ...patch } : b));
  if (!isSupabaseConfigured) writeLocal(STORAGE_KEY_BOOKINGS, updated);
  return updated;
}

export async function updateRoundAdmin(
  roundId: string,
  patch: { slot_limit: number; slots_taken: number; is_open: boolean },
  currentRounds: SaleRound[]
): Promise<SaleRound[]> {
  const safeLimit = Math.max(0, patch.slot_limit);
  const safeTaken = Math.max(0, Math.min(safeLimit, patch.slots_taken));
  const cleanPatch = { ...patch, slot_limit: safeLimit, slots_taken: safeTaken };

  if (isSupabaseConfigured) {
    await supabaseFetch<SaleRound[]>(`sale_rounds?id=eq.${encodeURIComponent(roundId)}`, {
      method: 'PATCH',
      body: JSON.stringify(cleanPatch),
    });
  }
  const updated = currentRounds.map((r) => (r.id === roundId ? { ...r, ...cleanPatch } : r));
  if (!isSupabaseConfigured) writeLocal(STORAGE_KEY_ROUNDS, updated);
  return updated;
}

export function buildInquiryMessage(params: {
  locale: Locale;
  concertTitle: string;
  roundLabel: string;
  zone: string;
  qty: number;
  region: 'thailand' | 'abroad';
  refCode?: string;
}): string {
  const { locale, concertTitle, roundLabel, zone, qty, region, refCode } = params;
  if (locale === 'th') {
    const lines = [
      `สวัสดีครับ/ค่ะ สอบถามค่าบริการกดบัตร`,
      `งาน: ${concertTitle}`,
      `รอบ: ${roundLabel}`,
      `โซน: ${zone} (${qty} ใบ)`,
      `ลูกค้า: ${region === 'thailand' ? 'ประเทศไทย' : 'ต่างประเทศ'}`,
    ];
    if (refCode) lines.push(`รหัสคิว: ${refCode}`);
    return lines.join('\n');
  }
  const lines = [
    `Hello, I would like a quote for ticket pressing.`,
    `Show: ${concertTitle}`,
    `Round: ${roundLabel}`,
    `Zone: ${zone} (${qty})`,
    `Location: ${region === 'thailand' ? 'Thailand' : 'Abroad'}`,
  ];
  if (refCode) lines.push(`Ref: ${refCode}`);
  return lines.join('\n');
}

export function getXProfileUrl(): string {
  return `https://x.com/${encodeURIComponent(X_HANDLE)}`;
}

export function getWhatsAppUrl(message: string): string {
  const cleanPhone = WHATSAPP_NUMBER.replace(/[^\d]/g, '');
  return `https://wa.me/${cleanPhone}?text=${encodeURIComponent(message)}`;
}

export function getCountdownParts(isoTarget?: string, nowMs: number = Date.now()) {
  if (!isoTarget) return null;
  const targetMs = new Date(isoTarget).getTime();
  if (Number.isNaN(targetMs)) return null;
  const diff = targetMs - nowMs;
  if (diff <= 0) return { isLive: true, days: 0, hours: 0, minutes: 0, seconds: 0 };
  const totalSec = Math.floor(diff / 1000);
  const days = Math.floor(totalSec / 86400);
  const hours = Math.floor((totalSec % 86400) / 3600);
  const minutes = Math.floor((totalSec % 3600) / 60);
  const seconds = totalSec % 60;
  return { isLive: false, days, hours, minutes, seconds };
}
