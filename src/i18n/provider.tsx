"use client";

import { useSearchParams } from "next/navigation";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useSyncExternalStore,
  type ReactNode,
} from "react";

import {
  defaultLocale,
  readStoredLocale,
  resolveLocale,
  storeLocale,
  type Locale,
} from "@/i18n/locales";
import { interpolate, messages, type Messages } from "@/i18n/messages";
import { localeFromQuery } from "@/i18n/query";

type LocaleContextValue = {
  locale: Locale;
  messages: Messages;
  setLocale: (locale: Locale) => void;
  t: (template: string, values?: Record<string, string>) => string;
};

const LocaleContext = createContext<LocaleContextValue | null>(null);

const listeners = new Set<() => void>();
let localeSnapshot: Locale = defaultLocale;
let localeReady = false;

function emitLocale() {
  for (const listener of listeners) listener();
}

function subscribeLocale(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

function writeLocale(next: Locale) {
  storeLocale(next);
  if (localeSnapshot === next && localeReady) return;
  localeSnapshot = next;
  localeReady = true;
  emitLocale();
}

function browserLanguages(): string[] {
  if (typeof navigator === "undefined") return [];
  return [...navigator.languages, navigator.language].filter(Boolean);
}

function readClientLocale(query: string | null): Locale {
  if (!localeReady) {
    localeSnapshot = resolveLocale({
      query,
      stored: readStoredLocale(),
      languages: browserLanguages(),
    });
    localeReady = true;
  }
  return localeSnapshot;
}

export function LocaleProvider({ children }: { children: ReactNode }) {
  const params = useSearchParams();
  const query = params.get("lang");
  const locale = useSyncExternalStore(
    subscribeLocale,
    () => readClientLocale(query),
    () => localeFromQuery(params) ?? defaultLocale,
  );

  useEffect(() => {
    writeLocale(
      resolveLocale({
        query,
        stored: readStoredLocale(),
        languages: browserLanguages(),
      }),
    );
    document.documentElement.lang = localeSnapshot;
  }, [query]);

  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  const setLocale = useCallback((next: Locale) => {
    writeLocale(next);
  }, []);

  const value = useMemo<LocaleContextValue>(
    () => ({
      locale,
      messages: messages[locale],
      setLocale,
      t: (template, values) => (values ? interpolate(template, values) : template),
    }),
    [locale, setLocale],
  );

  return <LocaleContext.Provider value={value}>{children}</LocaleContext.Provider>;
}

export function useI18n(): LocaleContextValue {
  const value = useContext(LocaleContext);
  if (!value) {
    throw new Error("useI18n must be used within LocaleProvider");
  }
  return value;
}
