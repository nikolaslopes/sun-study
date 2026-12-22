"use client";

import { formatHours } from "@/i18n/format";
import { useI18n } from "@/i18n/provider";

type YearStripProps = {
  hours: number[];
  month: number;
  onMonth: (month: number) => void;
};

export function YearStrip({ hours, month, onMonth }: YearStripProps) {
  const { locale, messages, t } = useI18n();

  return (
    <section className="border-line bg-floor shrink-0 border px-3 py-3">
      <h2 className="mb-2 text-sm">{messages.directSun}</h2>
      <ol className="grid grid-cols-12 gap-1">
        {hours.map((value, index) => {
          const selected = month === index + 1;
          const height = Math.min(100, (value / 8) * 100);
          const label = messages.months[index];
          const hoursText = formatHours(locale, value);
          return (
            <li key={label}>
              <button
                type="button"
                aria-pressed={selected}
                aria-label={t(messages.monthHours, { month: label, hours: hoursText })}
                className={
                  selected
                    ? "border-ink text-ink grid w-full gap-1 border-2 px-1 py-1.5"
                    : "text-muted hover:bg-paper grid w-full gap-1 border-2 border-transparent px-1 py-1.5"
                }
                onClick={() => onMonth(index + 1)}
              >
                <span className="bg-paper flex h-10 items-end">
                  <span className="bg-sun/85 block w-full" style={{ height: `${height}%` }} />
                </span>
                <span className="text-xs font-medium">{label}</span>
                <span className="font-mono text-[11px] tabular-nums">{hoursText}</span>
              </button>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
