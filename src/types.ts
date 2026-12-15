export type Locale = 'th' | 'en';

export type ConcertStatus = 'open' | 'soon' | 'closed';

export type RoundType = 'presale' | 'general';

export type BuyerRegion = 'thailand' | 'abroad';

export type ContactChannel = 'x' | 'whatsapp' | 'email';

export type PaymentMethod = 'credit_card_press' | 'bank_transfer_after';

export type BookingStatus =
  | 'requested'
  | 'confirmed'
  | 'quoted'
  | 'completed'
  | 'cancelled';

export interface Concert {
  id: string;
  slug: string;
  title_en: string;
  title_th: string;
  artist: string;
  promoter_tag: string;
  venue_en: string;
  venue_th: string;
  event_date: string;
  base_price_thb: number;
  is_featured: boolean;
  zone_options: string[];
  status: ConcertStatus;
}

export interface SaleRound {
  id: string;
  concert_id: string;
  round_type: RoundType;
  label_en: string;
  label_th: string;
  sale_date: string;
  sale_starts_at?: string;
  slot_limit: number;
  slots_taken: number;
  is_open: boolean;
}

export type CardBrand = 'visa' | 'mastercard';

export interface BookingRequest {
  id: string;
  reference_code: string;
  concert_id: string;
  round_id: string;
  customer_name: string;
  region: BuyerRegion;
  contact_channel: ContactChannel;
  contact_handle: string;
  preferred_zone: string;
  ticket_qty: number;
  payment_method: PaymentMethod;
  total_price_thb?: number;
  card_brand?: CardBrand;
  card_last4?: string;
  notes: string;
  status: BookingStatus;
  quote_note: string;
  appointment_at: string;
  created_at: string;
}

export interface NewBookingPayload {
  concert_id: string;
  round_id: string;
  customer_name: string;
  region: BuyerRegion;
  contact_channel: ContactChannel;
  contact_handle: string;
  preferred_zone: string;
  ticket_qty: number;
  payment_method: PaymentMethod;
  total_price_thb?: number;
  card_brand?: CardBrand;
  card_last4?: string;
  notes: string;
}

export interface NewConcertPayload {
  title_en: string;
  title_th: string;
  artist: string;
  promoter_tag: string;
  venue_en: string;
  venue_th: string;
  event_date: string;
  base_price_thb: number;
  is_featured: boolean;
  zone_options: string[];
  status: ConcertStatus;
  presale_date_label: string;
  presale_starts_at: string;
  presale_limit: number;
  general_date_label: string;
  general_starts_at: string;
  general_limit: number;
}

export type AppView = 'events' | 'status' | 'checkout' | 'admin';
