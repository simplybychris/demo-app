import { format, formatRelative, parseISO, isValid } from 'date-fns';
import { pl } from 'date-fns/locale';

export function formatCurrency(amount: number | undefined | null): string {
  const val = (amount == null || isNaN(amount as number)) ? 0 : (amount as number);
  return val
    .toFixed(2)
    .replace('.', ',')
    .replace(/\B(?=(\d{3})+(?!\d))/g, ' ') + ' zł';
}

function parseDate(dateStr: string): Date {
  if (!dateStr) return new Date();
  // ISO date strings like "2026-04-08" — parse as local time to avoid UTC offset issues
  const d = dateStr.includes('T') ? new Date(dateStr) : parseISO(dateStr);
  return isValid(d) ? d : new Date();
}

export function formatDate(dateStr: string): string {
  return format(parseDate(dateStr), 'd MMM yyyy', { locale: pl });
}

export function formatDateShort(dateStr: string): string {
  return format(parseDate(dateStr), 'd MMM', { locale: pl });
}

export function formatDateRelative(dateStr: string): string {
  return formatRelative(parseDate(dateStr), new Date(), { locale: pl });
}

export function formatMonthYear(date: Date): string {
  return format(date, 'LLLL yyyy', { locale: pl });
}

export function formatMonthShort(date: Date): string {
  return format(date, 'LLL', { locale: pl });
}
