"use client";

import * as Slider from "@radix-ui/react-slider";

type SliderFieldProps = {
  label: string;
  value: number;
  min: number;
  max: number;
  step: number;
  valueText: string;
  onChange: (value: number) => void;
};

export function SliderField({
  label,
  value,
  min,
  max,
  step,
  valueText,
  onChange,
}: SliderFieldProps) {
  return (
    <div className="grid gap-2">
      <div className="flex items-baseline justify-between gap-3 text-sm">
        <span>{label}</span>
        <span className="text-muted min-w-12 text-right font-mono text-xs tabular-nums">
          {valueText}
        </span>
      </div>
      <Slider.Root
        className="relative flex h-5 touch-none items-center"
        min={min}
        max={max}
        step={step}
        value={[value]}
        onValueChange={([next]) => {
          if (next !== undefined) onChange(next);
        }}
      >
        <Slider.Track className="bg-line relative h-px grow">
          <Slider.Range className="bg-ink absolute h-px" />
        </Slider.Track>
        <Slider.Thumb
          aria-label={label}
          className="border-ink bg-paper block size-3.5 rounded-full border"
        />
      </Slider.Root>
    </div>
  );
}
