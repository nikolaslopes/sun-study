"use client";

import { CheckIcon, ChevronDownIcon } from "@radix-ui/react-icons";
import * as Select from "@radix-ui/react-select";

import { useI18n } from "@/i18n/provider";
import { isLocale, localeNames, locales } from "@/i18n/locales";

export function LanguageSwitcher() {
  const { locale, messages, setLocale } = useI18n();

  return (
    <Select.Root
      value={locale}
      onValueChange={(value) => {
        if (isLocale(value)) setLocale(value);
      }}
    >
      <Select.Trigger
        aria-label={messages.language}
        className="border-line bg-paper text-ink hover:bg-floor inline-flex h-9 items-center gap-1 border px-2 text-xs"
      >
        <Select.Value />
        <Select.Icon>
          <ChevronDownIcon />
        </Select.Icon>
      </Select.Trigger>
      <Select.Portal>
        <Select.Content
          position="popper"
          sideOffset={4}
          align="end"
          className="border-line bg-paper z-50 overflow-hidden border"
        >
          <Select.Viewport className="p-1">
            {locales.map((item) => (
              <Select.Item
                key={item}
                value={item}
                className="data-highlighted:bg-ink data-highlighted:text-paper flex cursor-pointer items-center justify-between gap-3 px-2 py-1.5 text-sm outline-none"
              >
                <Select.ItemText>{localeNames[item]}</Select.ItemText>
                <Select.ItemIndicator>
                  <CheckIcon />
                </Select.ItemIndicator>
              </Select.Item>
            ))}
          </Select.Viewport>
        </Select.Content>
      </Select.Portal>
    </Select.Root>
  );
}
