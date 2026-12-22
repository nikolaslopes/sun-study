export const locales = ["en", "pt-BR", "fr", "ja"] as const;

export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = "en";

export const localeStorageKey = "sun-study-locale";

export const localeNames: Record<Locale, string> = {
  en: "English",
  "pt-BR": "Português",
  fr: "Français",
  ja: "日本語",
};

export function isLocale(value: string | null | undefined): value is Locale {
  return locales.includes(value as Locale);
}

export function matchLocale(tag: string): Locale | null {
  const normalized = tag.trim().toLowerCase().replaceAll("_", "-");
  if (!normalized) return null;
  if (normalized === "pt" || normalized.startsWith("pt-")) return "pt-BR";
  if (normalized === "fr" || normalized.startsWith("fr-")) return "fr";
  if (normalized === "ja" || normalized.startsWith("ja-")) return "ja";
  if (normalized === "en" || normalized.startsWith("en-")) return "en";
  return null;
}

export function detectLocale(candidates: readonly string[]): Locale {
  for (const candidate of candidates) {
    const locale = matchLocale(candidate);
    if (locale) return locale;
  }
  return defaultLocale;
}

export function readStoredLocale(): Locale | null {
  try {
    const stored = window.localStorage.getItem(localeStorageKey);
    return isLocale(stored) ? stored : null;
  } catch {
    return null;
  }
}

export function storeLocale(locale: Locale): void {
  try {
    window.localStorage.setItem(localeStorageKey, locale);
  } catch {
    // Ignore private-mode storage failures.
  }
}

export function resolveLocale(options: {
  query?: string | null;
  stored?: string | null;
  languages?: readonly string[];
}): Locale {
  if (isLocale(options.query)) return options.query;
  const fromQuery = options.query ? matchLocale(options.query) : null;
  if (fromQuery) return fromQuery;
  if (isLocale(options.stored)) return options.stored;
  return detectLocale(options.languages ?? []);
}
