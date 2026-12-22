"use client";

import { CheckIcon, ChevronDownIcon, PauseIcon, PlayIcon } from "@radix-ui/react-icons";
import * as Select from "@radix-ui/react-select";
import * as ToggleGroup from "@radix-ui/react-toggle-group";

import { SliderField } from "@/components/slider-field";
import { cities } from "@/data/cities";
import { formatMeters } from "@/i18n/format";
import { useI18n } from "@/i18n/provider";
import { compass, formatDegrees, formatHour } from "@/sun/format";
import type { Wall } from "@/sun/geometry";
import type { Scene } from "@/state/scene";

const walls: Wall[] = ["north", "east", "south", "west"];

type ControlsProps = {
  scene: Scene;
  playing: boolean;
  altitude: number;
  azimuth: number;
  lit: boolean;
  onChange: (patch: Partial<Scene>) => void;
  onTogglePlay: () => void;
};

export function Controls({
  scene,
  playing,
  altitude,
  azimuth,
  lit,
  onChange,
  onTogglePlay,
}: ControlsProps) {
  const { locale, messages } = useI18n();
  const up = altitude > 0;
  return (
    <aside className="border-line bg-floor grid gap-5 border p-5">
      <div className="grid gap-2 text-sm">
        <span id="city-label">{messages.city}</span>
        <Select.Root value={scene.city} onValueChange={(city) => onChange({ city })}>
          <Select.Trigger
            aria-labelledby="city-label"
            className="border-line bg-paper flex w-full items-center justify-between gap-3 border px-3 py-2"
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
              className="border-line bg-paper z-50 max-h-72 w-(--radix-select-trigger-width) overflow-hidden border"
            >
              <Select.Viewport className="p-1">
                {cities.map((city) => (
                  <Select.Item
                    key={city.id}
                    value={city.id}
                    className="data-highlighted:bg-ink data-highlighted:text-paper flex cursor-pointer items-center justify-between gap-3 px-2 py-1.5 text-sm outline-none"
                  >
                    <Select.ItemText>{messages.cities[city.id]}</Select.ItemText>
                    <Select.ItemIndicator>
                      <CheckIcon />
                    </Select.ItemIndicator>
                  </Select.Item>
                ))}
              </Select.Viewport>
            </Select.Content>
          </Select.Portal>
        </Select.Root>
      </div>

      <div className="grid gap-2">
        <p className="text-sm">{messages.windowWall}</p>
        <ToggleGroup.Root
          type="single"
          value={scene.wall}
          onValueChange={(wall) => {
            if (wall === "north" || wall === "east" || wall === "south" || wall === "west") {
              onChange({ wall });
            }
          }}
          className="grid grid-cols-4 gap-1"
        >
          {walls.map((wall) => (
            <ToggleGroup.Item
              key={wall}
              value={wall}
              className="border-line bg-paper data-[state=on]:bg-ink data-[state=on]:text-paper border px-1 py-2 text-xs"
            >
              {messages.walls[wall]}
            </ToggleGroup.Item>
          ))}
        </ToggleGroup.Root>
      </div>

      <SliderField
        label={messages.windowWidth}
        value={scene.width}
        min={0.6}
        max={3.2}
        step={0.1}
        valueText={formatMeters(locale, scene.width)}
        onChange={(width) => onChange({ width })}
      />
      <SliderField
        label={messages.sillHeight}
        value={scene.sill}
        min={0.4}
        max={1.3}
        step={0.1}
        valueText={formatMeters(locale, scene.sill)}
        onChange={(sill) => onChange({ sill })}
      />

      <div className="grid gap-3">
        <SliderField
          label={messages.hour}
          value={scene.hour}
          min={5}
          max={19}
          step={0.05}
          valueText={formatHour(scene.hour)}
          onChange={(hour) => onChange({ hour })}
        />
        <button
          type="button"
          className="border-ink flex h-10 items-center justify-center gap-2 border text-sm"
          onClick={onTogglePlay}
        >
          {playing ? <PauseIcon /> : <PlayIcon />}
          {playing ? messages.pause : messages.simulateDay}
        </button>
      </div>

      <dl className="grid grid-cols-[5.5rem_1fr] items-baseline gap-y-2">
        <dt className="text-muted text-xs">{messages.hour}</dt>
        <dd className="font-mono text-lg tabular-nums">{formatHour(scene.hour)}</dd>
        <dt className="text-muted text-xs">{messages.altitude}</dt>
        <dd className="font-mono text-lg tabular-nums">{up ? formatDegrees(altitude) : "—"}</dd>
        <dt className="text-muted text-xs">{messages.from}</dt>
        <dd className="text-lg whitespace-nowrap capitalize">
          {up ? messages.compass[compass(azimuth)] : "—"}
        </dd>
        <dt className="text-muted text-xs">{messages.spot}</dt>
        <dd className="text-lg whitespace-nowrap">{lit ? messages.inSun : messages.inShade}</dd>
      </dl>
    </aside>
  );
}
