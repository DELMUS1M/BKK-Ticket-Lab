import { CheckCircle2, Clock, CircleAlert, CircleX, MessageSquareText } from 'lucide-react';
import type { BookingStatus, ConcertStatus } from '../types';

export function BookingStatusLabel({
  status,
  label,
}: {
  status: BookingStatus;
  label: string;
}) {
  const config: Record<
    BookingStatus,
    { icon: typeof Clock; color: string }
  > = {
    requested: { icon: Clock, color: 'var(--tone-ink-secondary)' },
    confirmed: { icon: CheckCircle2, color: 'var(--tone-info-ink)' },
    quoted: { icon: MessageSquareText, color: 'var(--tone-warning-ink)' },
    completed: { icon: CheckCircle2, color: 'var(--tone-success-ink)' },
    cancelled: { icon: CircleX, color: 'var(--tone-destructive-ink)' },
  };
  const { icon: Icon, color } = config[status];
  return (
    <span className="inline-flex items-center gap-1.5 text-[13px] font-medium" style={{ color }}>
      <Icon size={14} strokeWidth={1.5} aria-hidden="true" />
      <span>{label}</span>
    </span>
  );
}

export function ConcertStatusLabel({
  status,
  label,
}: {
  status: ConcertStatus;
  label: string;
}) {
  const config: Record<ConcertStatus, { icon: typeof Clock; color: string }> = {
    open: { icon: CheckCircle2, color: 'var(--tone-success-ink)' },
    soon: { icon: Clock, color: 'var(--tone-warning-ink)' },
    closed: { icon: CircleAlert, color: 'var(--tone-ink-muted)' },
  };
  const { icon: Icon, color } = config[status];
  return (
    <span className="inline-flex items-center gap-1.5 text-[13px] font-medium" style={{ color }}>
      <Icon size={14} strokeWidth={1.5} aria-hidden="true" />
      <span>{label}</span>
    </span>
  );
}
