import type { Locale } from "@/i18n/locales";

export function formatMeters(locale: Locale, value: number, digits = 1): string {
  const amount = new Intl.NumberFormat(locale, {
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  }).format(value);
  return `${amount} m`;
}

export function formatHours(locale: Locale, value: number): string {
  if (value <= 0) return "0";
  return new Intl.NumberFormat(locale, {
    minimumFractionDigits: 1,
    maximumFractionDigits: 1,
  }).format(value);
}

export function formatRoomSize(locale: Locale, width: number, depth: number): string {
  const format = new Intl.NumberFormat(locale, {
    minimumFractionDigits: 1,
    maximumFractionDigits: 1,
  });
  return `${format.format(width)} × ${format.format(depth)} m`;
}
