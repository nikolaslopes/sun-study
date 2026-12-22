import { isLocale, type Locale } from "@/i18n/locales";

export function localeFromQuery(params: URLSearchParams): Locale | null {
  const value = params.get("lang");
  return isLocale(value) ? value : null;
}

export function withLocaleQuery(sceneQuery: string, locale: Locale): string {
  const params = new URLSearchParams(sceneQuery);
  params.set("lang", locale);
  return params.toString();
}
