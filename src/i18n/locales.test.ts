import { describe, expect, it } from "vitest";

import { detectLocale, matchLocale, resolveLocale } from "@/i18n/locales";
import { interpolate, messages } from "@/i18n/messages";
import { withLocaleQuery } from "@/i18n/query";
import { formatHours, formatMeters } from "@/i18n/format";

describe("matchLocale", () => {
  it("maps language tags onto the supported locales", () => {
    expect(matchLocale("pt-BR")).toBe("pt-BR");
    expect(matchLocale("pt")).toBe("pt-BR");
    expect(matchLocale("fr-CA")).toBe("fr");
    expect(matchLocale("ja-JP")).toBe("ja");
    expect(matchLocale("en-US")).toBe("en");
    expect(matchLocale("de")).toBeNull();
  });
});

describe("resolveLocale", () => {
  it("prefers the query, then storage, then the browser", () => {
    expect(resolveLocale({ query: "fr", stored: "ja", languages: ["en"] })).toBe("fr");
    expect(resolveLocale({ stored: "ja", languages: ["en"] })).toBe("ja");
    expect(resolveLocale({ languages: ["pt-BR", "en"] })).toBe("pt-BR");
    expect(detectLocale(["de", "ja"])).toBe("ja");
  });
});

describe("messages", () => {
  it("keeps the same keys in every locale", () => {
    const keys = Object.keys(messages.en).sort();
    for (const locale of Object.values(messages)) {
      expect(Object.keys(locale).sort()).toEqual(keys);
    }
  });

  it("fills placeholders", () => {
    expect(interpolate(messages.en.monthHours, { month: "Jun", hours: "3.2" })).toBe(
      "Jun, 3.2 hours of direct sun",
    );
  });
});

describe("format", () => {
  it("uses the locale decimal separator", () => {
    expect(formatMeters("en", 1.8)).toBe("1.8 m");
    expect(formatMeters("pt-BR", 1.8)).toBe("1,8 m");
    expect(formatHours("fr", 3.2)).toBe("3,2");
  });
});

describe("withLocaleQuery", () => {
  it("keeps the scene query and adds the language", () => {
    expect(withLocaleQuery("city=recife&view=plan", "ja")).toBe("city=recife&view=plan&lang=ja");
  });
});
