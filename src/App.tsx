import { useEffect, useRef, useState } from 'react';
import { CalendarDays, MessageCircle, Moon, Search, Sun, Ticket } from 'lucide-react';
import { AdminView } from './components/AdminView';
import { CheckoutView } from './components/CheckoutView';
import { EventsView } from './components/EventsView';
import { StatusView } from './components/StatusView';
import { dictionaries } from './lib/i18n';
import {
  buildInquiryMessage,
  createBookingRequest,
  createConcertAndRounds,
  getWhatsAppUrl,
  getXProfileUrl,
  loadInitialData,
  updateBookingAdmin,
  updateRoundAdmin,
} from './lib/store';
import type {
  AppView,
  BookingRequest,
  BookingStatus,
  Concert,
  Locale,
  NewBookingPayload,
  NewConcertPayload,
  SaleRound,
} from './types';

const PREF_LOCALE_KEY = 'bkk_tp_locale';
const PREF_THEME_KEY = 'bkk_tp_theme';

export default function App() {
  const [locale, setLocale] = useState<Locale>(() => {
    try {
      const saved = localStorage.getItem(PREF_LOCALE_KEY);
      return saved === 'en' ? 'en' : 'th';
    } catch {
      return 'th';
    }
  });

  const [darkMode, setDarkMode] = useState<boolean>(() => {
    try {
      return localStorage.getItem(PREF_THEME_KEY) === 'dark';
    } catch {
      return false;
    }
  });

  const [view, setView] = useState<AppView>(() =>
    window.location.hash === '#admin' ? 'admin' : 'events'
  );
  const [statusRef, setStatusRef] = useState<string | undefined>(undefined);
  const [checkoutDraft, setCheckoutDraft] = useState<{
    payload: NewBookingPayload;
    unitPriceThb: number;
  } | null>(null);
  const [adminUnlocked, setAdminUnlocked] = useState(false);

  const [concerts, setConcerts] = useState<Concert[]>([]);
  const [rounds, setRounds] = useState<SaleRound[]>([]);
  const [bookings, setBookings] = useState<BookingRequest[]>([]);
  const [loading, setLoading] = useState(true);
  const [toast, setToast] = useState<string | null>(null);

  const [navVisible, setNavVisible] = useState(true);
  const lastScrollY = useRef(0);

  const secretTapCount = useRef(0);
  const secretTapTimer = useRef<number | null>(null);

  const copy = dictionaries[locale];

  // Auto-hide floating pill nav on scroll down, reveal on scroll up
  useEffect(() => {
    const onScroll = () => {
      const currentY = window.scrollY;
      const delta = currentY - lastScrollY.current;
      if (currentY <= 72) {
        setNavVisible(true);
      } else if (delta > 6) {
        setNavVisible(false);
      } else if (delta < -6) {
        setNavVisible(true);
      }
      lastScrollY.current = currentY;
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Hidden Admin access: URL hash #admin or Ctrl/Cmd + Shift + A
  useEffect(() => {
    const onHashChange = () => {
      if (window.location.hash === '#admin') {
        setView('admin');
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.shiftKey && e.key.toLowerCase() === 'a') {
        e.preventDefault();
        setView('admin');
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    };
    window.addEventListener('hashchange', onHashChange);
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('hashchange', onHashChange);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, []);

  const handleSecretFooterTap = () => {
    secretTapCount.current += 1;
    if (secretTapTimer.current) window.clearTimeout(secretTapTimer.current);
    if (secretTapCount.current >= 5) {
      secretTapCount.current = 0;
      setView('admin');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    secretTapTimer.current = window.setTimeout(() => {
      secretTapCount.current = 0;
    }, 1800);
  };

  useEffect(() => {
    document.documentElement.lang = locale;
    try {
      localStorage.setItem(PREF_LOCALE_KEY, locale);
    } catch {
      // ignore
    }
  }, [locale]);

  useEffect(() => {
    const root = document.documentElement;
    if (darkMode) root.classList.add('dark');
    else root.classList.remove('dark');
    try {
      localStorage.setItem(PREF_THEME_KEY, darkMode ? 'dark' : 'light');
    } catch {
      // ignore
    }
  }, [darkMode]);

  useEffect(() => {
    let active = true;
    loadInitialData()
      .then((data) => {
        if (!active) return;
        setConcerts(data.concerts);
        setRounds(data.rounds);
        setBookings(data.bookings);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const notify = (msg: string) => {
    setToast(msg);
    setTimeout(() => {
      setToast((current) => (current === msg ? null : current));
    }, 3200);
  };

  const handleSubmitBooking = async (payload: NewBookingPayload) => {
    const concert = concerts.find((c) => c.id === payload.concert_id);
    const { booking, updatedRounds } = await createBookingRequest(
      payload,
      concert,
      rounds,
      bookings
    );
    setBookings((prev) => [booking, ...prev]);
    setRounds(updatedRounds);
    return booking;
  };

  const handleUpdateBooking = async (
    bookingId: string,
    patch: { status: BookingStatus; quote_note: string; appointment_at: string }
  ) => {
    const updated = await updateBookingAdmin(bookingId, patch, bookings);
    setBookings(updated);
  };

  const handleUpdateRound = async (
    roundId: string,
    patch: { slot_limit: number; slots_taken: number; is_open: boolean }
  ) => {
    const updated = await updateRoundAdmin(roundId, patch, rounds);
    setRounds(updated);
  };

  const handleAddConcert = async (payload: NewConcertPayload) => {
    const result = await createConcertAndRounds(payload, concerts, rounds);
    setConcerts(result.concerts);
    setRounds(result.rounds);
  };

  const handleProceedToCheckout = (payload: NewBookingPayload, unitPriceThb: number) => {
    setCheckoutDraft({ payload, unitPriceThb });
    setView('checkout');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const goToStatus = (refCode?: string) => {
    setStatusRef(refCode);
    setView('status');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const featuredConcert = concerts.find((c) => c.is_featured) || concerts[0];
  const quickMessage = buildInquiryMessage({
    locale,
    concertTitle: featuredConcert
      ? locale === 'th'
        ? featuredConcert.title_th
        : featuredConcert.title_en
      : 'Bangkok Concert',
    roundLabel: locale === 'th' ? 'รอบพรีเซล / ทั่วไป' : 'Pre-sale / General',
    zone: featuredConcert?.zone_options[0] || 'VIP',
    qty: 1,
    region: locale === 'th' ? 'thailand' : 'abroad',
  });

  const handleOpenX = async () => {
    try {
      await navigator.clipboard.writeText(quickMessage);
      notify(copy.xDraftCopiedToast);
    } catch {
      // ignore
    }
  };

  const publicNavItems: { id: AppView; label: string; icon: typeof CalendarDays }[] = [
    { id: 'events', label: copy.navEvents, icon: CalendarDays },
    { id: 'status', label: copy.navStatus, icon: Search },
  ];

  const handleNav = (target: AppView) => {
    setView(target);
    if (window.location.hash === '#admin') {
      window.history.replaceState(null, '', window.location.pathname);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="tone-app flex flex-col">
      {/* Floating Glass Pill Navigation (auto-hides on scroll down, returns on scroll up) */}
      <header
        className={`fixed top-3 sm:top-4 inset-x-0 px-3 sm:px-6 pointer-events-none transition-[transform,opacity] duration-200 ease-out ${
          navVisible ? 'translate-y-0 opacity-100' : '-translate-y-24 opacity-0'
        }`}
        style={{ zIndex: 'var(--tone-z-header)' }}
      >
        <div
          className={`tone-glass-floating mx-auto max-w-[960px] rounded-[var(--tone-radius-pill)] pl-3.5 sm:pl-4 pr-1.5 py-1.5 flex items-center justify-between gap-2 ${
            navVisible ? 'pointer-events-auto' : 'pointer-events-none'
          }`}
        >
          {/* Left: Brand */}
          <button
            type="button"
            onClick={() => handleNav('events')}
            className="inline-flex items-center gap-2 text-[14px] sm:text-[15px] font-semibold tracking-tight text-[var(--tone-ink)] cursor-pointer shrink-0 pr-1"
          >
            <Ticket size={18} strokeWidth={1.6} aria-hidden="true" />
            <span className="hidden sm:inline">{copy.brand}</span>
            <span className="sm:hidden">BKK</span>
          </button>

          {/* Center: Expanding capsule nav (active shows high-contrast pill + label; inactive shows icon) */}
          <nav aria-label="Primary" className="flex items-center gap-1">
            {publicNavItems.map((item) => {
              const Icon = item.icon;
              const active = view === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  aria-label={item.label}
                  aria-current={active ? 'page' : undefined}
                  onClick={() => handleNav(item.id)}
                  className={`inline-flex items-center justify-center gap-1.5 rounded-[var(--tone-radius-pill)] min-h-[36px] text-[13px] font-medium cursor-pointer transition-[background-color,color,padding,transform] duration-150 active:scale-[0.97] ${
                    active
                      ? 'bg-[var(--tone-primary)] text-[var(--tone-ink-on-primary)] px-3.5 sm:px-4'
                      : 'text-[var(--tone-ink-secondary)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)] px-2.5 sm:px-3'
                  }`}
                >
                  <Icon size={15} strokeWidth={1.6} aria-hidden="true" />
                  <span className={active ? 'inline' : 'hidden md:inline'}>
                    {item.label}
                  </span>
                </button>
              );
            })}
          </nav>

          {/* Right: Quiet theme toggle + circular high-contrast TH/EN badge */}
          <div className="flex items-center gap-1 shrink-0">
            <button
              type="button"
              onClick={() => setDarkMode((d) => !d)}
              aria-label={darkMode ? copy.switchThemeLight : copy.switchThemeDark}
              className="inline-flex items-center justify-center w-9 h-9 rounded-[var(--tone-radius-pill)] text-[var(--tone-ink-secondary)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)] cursor-pointer transition-[background-color,color,transform] duration-150 active:scale-[0.95]"
            >
              {darkMode ? (
                <Sun size={16} strokeWidth={1.5} aria-hidden="true" />
              ) : (
                <Moon size={16} strokeWidth={1.5} aria-hidden="true" />
              )}
            </button>

            <button
              type="button"
              onClick={() => setLocale((l) => (l === 'th' ? 'en' : 'th'))}
              aria-label={locale === 'th' ? 'Switch to English' : 'เปลี่ยนเป็นภาษาไทย'}
              className="inline-flex items-center justify-center w-9 h-9 rounded-[var(--tone-radius-pill)] bg-[var(--tone-primary)] text-[var(--tone-ink-on-primary)] text-[12px] font-semibold tracking-tight cursor-pointer transition-[opacity,transform] duration-150 hover:opacity-90 active:scale-[0.95]"
            >
              {locale === 'th' ? 'TH' : 'EN'}
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 pt-20 sm:pt-24 pb-24">
        {loading ? (
          <div className="tone-page py-12 space-y-6">
            <div className="h-56 rounded-[var(--tone-radius-lg)] bg-[var(--tone-bg-subtle)]" />
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="h-36 rounded-[var(--tone-radius-lg)] bg-[var(--tone-bg-subtle)]" />
              <div className="h-36 rounded-[var(--tone-radius-lg)] bg-[var(--tone-bg-subtle)]" />
              <div className="h-36 rounded-[var(--tone-radius-lg)] bg-[var(--tone-bg-subtle)]" />
            </div>
          </div>
        ) : view === 'events' ? (
          <EventsView
            locale={locale}
            copy={copy}
            concerts={concerts}
            rounds={rounds}
            onProceedToCheckout={handleProceedToCheckout}
            onGoToStatus={goToStatus}
            onNotify={notify}
          />
        ) : view === 'checkout' && checkoutDraft ? (
          <CheckoutView
            locale={locale}
            copy={copy}
            draft={checkoutDraft.payload}
            concert={
              concerts.find((c) => c.id === checkoutDraft.payload.concert_id) ||
              concerts[0]
            }
            round={
              rounds.find((r) => r.id === checkoutDraft.payload.round_id) ||
              rounds[0]
            }
            unitPriceThb={checkoutDraft.unitPriceThb}
            onBack={() => {
              setView('events');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onCompletePayment={handleSubmitBooking}
            onGoToStatus={goToStatus}
            onNotify={notify}
          />
        ) : view === 'status' ? (
          <StatusView
            locale={locale}
            copy={copy}
            concerts={concerts}
            rounds={rounds}
            bookings={bookings}
            initialRef={statusRef}
            onNotify={notify}
          />
        ) : (
          <AdminView
            locale={locale}
            copy={copy}
            concerts={concerts}
            rounds={rounds}
            bookings={bookings}
            unlocked={adminUnlocked}
            onUnlock={() => setAdminUnlocked(true)}
            onLock={() => setAdminUnlocked(false)}
            onUpdateBooking={handleUpdateBooking}
            onUpdateRound={handleUpdateRound}
            onAddConcert={handleAddConcert}
            onNotify={notify}
          />
        )}
      </main>

      {/* Quiet Footer (5 rapid taps on brand wordmark opens hidden Admin) */}
      <footer className="border-t border-[var(--tone-border)] py-6 pb-24 sm:pb-8">
        <div className="tone-page flex flex-wrap items-center justify-between gap-3 text-[13px] text-[var(--tone-ink-muted)]">
          <span>{copy.footerNote}</span>
          <button
            type="button"
            onClick={handleSecretFooterTap}
            className="tone-tabular text-[var(--tone-ink-muted)] cursor-default select-none bg-transparent border-0 p-0"
          >
            {copy.brand}
          </button>
        </div>
      </footer>

      {/* Floating Glass Quick Contact Dock (X @erin_wang3 & WhatsApp +254 798 169183) */}
      <div
        className="tone-glass-floating fixed bottom-4 right-4 sm:bottom-6 sm:right-6 rounded-[var(--tone-radius-pill)] p-1.5 flex items-center gap-1"
        style={{ zIndex: 'var(--tone-z-dock)' }}
      >
        <a
          href={getXProfileUrl()}
          target="_blank"
          rel="noopener noreferrer"
          onClick={handleOpenX}
          className="tone-btn tone-btn-ghost !rounded-[var(--tone-radius-pill)] !px-3.5 !min-h-[38px] text-[13px] text-[var(--tone-ink)]"
        >
          <MessageCircle size={15} strokeWidth={1.5} aria-hidden="true" />
          <span>{copy.dockX}</span>
        </a>
        <div className="h-4 w-px bg-[var(--tone-border-strong)]" aria-hidden="true" />
        <a
          href={getWhatsAppUrl(quickMessage)}
          target="_blank"
          rel="noopener noreferrer"
          className="tone-btn tone-btn-ghost !rounded-[var(--tone-radius-pill)] !px-3.5 !min-h-[38px] text-[13px] text-[var(--tone-ink)]"
        >
          <MessageCircle size={15} strokeWidth={1.5} aria-hidden="true" />
          <span>{copy.dockWhatsApp}</span>
        </a>
      </div>

      {/* Transient Toast */}
      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="tone-glass-floating fixed bottom-20 sm:bottom-6 left-1/2 -translate-x-1/2 rounded-[var(--tone-radius-pill)] px-4 py-2 text-[13px] font-medium text-[var(--tone-ink)] whitespace-nowrap"
          style={{ zIndex: 'var(--tone-z-toast)' }}
        >
          {toast}
        </div>
      )}
    </div>
  );
}
