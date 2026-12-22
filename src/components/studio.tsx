"use client";

import { GitHubLogoIcon } from "@radix-ui/react-icons";
import * as ToggleGroup from "@radix-ui/react-toggle-group";
import dynamic from "next/dynamic";
import Image from "next/image";
import { useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";

import { Controls } from "@/components/controls";
import { LanguageSwitcher } from "@/components/language-switcher";
import { RoomPlan } from "@/components/room-plan";
import { YearStrip } from "@/components/year-strip";
import { findCity } from "@/data/cities";
import { room, studyYear, windowHeight } from "@/data/room";
import { formatRoomSize } from "@/i18n/format";
import { useI18n } from "@/i18n/provider";
import { withLocaleQuery } from "@/i18n/query";
import { pointReceivesSun, sunPatch } from "@/sun/geometry";
import { monthlyDirectHours } from "@/sun/hours";
import { solarPosition } from "@/sun/position";
import { parseScene, sceneToQuery, type Scene, type View } from "@/state/scene";

function RoomLoading() {
  const { messages } = useI18n();
  return (
    <p className="text-muted grid aspect-[4/5] place-items-center text-sm">
      {messages.openingRoom}
    </p>
  );
}

const RoomView = dynamic(() => import("@/components/room-view").then((mod) => mod.RoomView), {
  ssr: false,
  loading: () => <RoomLoading />,
});

const views: View[] = ["plan", "room"];

export function Studio() {
  const router = useRouter();
  const params = useSearchParams();
  const { locale, messages } = useI18n();
  const [scene, setScene] = useState(() => parseScene(params));
  const [playing, setPlaying] = useState(false);

  const city = findCity(scene.city);
  const opening = {
    wall: scene.wall,
    width: scene.width,
    sill: scene.sill,
    height: windowHeight,
  };
  const point = { x: scene.x, y: scene.y };
  const sun = solarPosition({
    latitude: city.latitude,
    longitude: city.longitude,
    timeZone: city.timeZone,
    year: studyYear,
    month: scene.month,
    day: 15,
    hour: scene.hour,
  });
  const patch = sunPatch(room, opening, sun.altitude, sun.azimuth);
  const lit = pointReceivesSun(point, room, opening, sun.altitude, sun.azimuth);

  const hours = monthlyDirectHours({
    latitude: city.latitude,
    longitude: city.longitude,
    timeZone: city.timeZone,
    year: studyYear,
    room,
    opening,
    point,
  });

  useEffect(() => {
    if (!playing) return;
    let frame = 0;
    let last = performance.now();

    const tick = (now: number) => {
      const delta = (now - last) / 1000;
      last = now;
      let reachedEnd = false;
      setScene((current) => {
        const hour = current.hour + delta;
        if (hour >= 19) {
          reachedEnd = true;
          return { ...current, hour: 19 };
        }
        return { ...current, hour };
      });
      if (reachedEnd) {
        setPlaying(false);
        return;
      }
      frame = requestAnimationFrame(tick);
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [playing]);

  useEffect(() => {
    if (playing) return;
    const query = withLocaleQuery(sceneToQuery(scene), locale);
    if (query === params.toString()) return;
    const timeout = window.setTimeout(() => {
      router.replace(`/?${query}`, { scroll: false });
    }, 160);
    return () => window.clearTimeout(timeout);
  }, [playing, scene, params, router, locale]);

  function update(patch: Partial<Scene>) {
    if (patch.hour !== undefined) setPlaying(false);
    setScene((current) => ({ ...current, ...patch }));
  }

  return (
    <main className="mx-auto flex min-h-dvh max-w-6xl flex-col gap-4 px-5 py-4 md:px-8 lg:h-dvh lg:max-h-dvh lg:overflow-hidden">
      <header className="flex shrink-0 items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <Image src="/logo.svg" alt="" width={40} height={40} className="size-10" />
          <div>
            <h1 className="font-serif text-3xl tracking-tight">SunStudy</h1>
            <p className="text-muted mt-1 text-sm">{messages.tagline}</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <LanguageSwitcher />
          <a
            href="https://github.com/nikolaslopes/sun-study"
            target="_blank"
            rel="noreferrer"
            aria-label={messages.github}
            className="border-line text-ink hover:bg-floor inline-flex size-9 items-center justify-center border"
          >
            <GitHubLogoIcon className="size-5" aria-hidden />
          </a>
        </div>
      </header>

      <div className="grid min-h-0 flex-1 items-stretch gap-4 lg:grid-cols-[minmax(0,1fr)_20rem]">
        <section className="border-line bg-floor flex min-h-0 flex-col border p-4">
          <div className="mb-3 flex items-center justify-between gap-3">
            <p className="text-muted font-mono text-xs">
              {formatRoomSize(locale, room.width, room.depth)}
            </p>
            <ToggleGroup.Root
              type="single"
              value={scene.view}
              onValueChange={(view) => {
                if (view === "plan" || view === "room") update({ view });
              }}
              className="grid grid-cols-2"
            >
              {views.map((item) => (
                <ToggleGroup.Item
                  key={item}
                  value={item}
                  className="border-line bg-paper data-[state=on]:bg-ink data-[state=on]:text-paper border px-3 py-1.5 text-xs"
                >
                  {item === "plan" ? messages.plan : messages.room}
                </ToggleGroup.Item>
              ))}
            </ToggleGroup.Root>
          </div>
          {scene.view === "room" ? (
            <div className="min-h-0 w-full flex-1">
              <RoomView
                opening={opening}
                altitude={sun.altitude}
                azimuth={sun.azimuth}
                point={point}
                lit={lit}
              />
            </div>
          ) : (
            <div className="min-h-0 w-full flex-1">
              <RoomPlan
                opening={opening}
                patch={patch}
                point={point}
                lit={lit}
                onPoint={(next) => update({ x: next.x, y: next.y })}
              />
            </div>
          )}
          <p className="text-muted mt-3 text-xs">
            {scene.view === "room" ? messages.roomHint : messages.planHint}
          </p>
        </section>
        <div className="min-h-0 lg:overflow-y-auto">
          <Controls
            scene={scene}
            playing={playing}
            altitude={sun.altitude}
            azimuth={sun.azimuth}
            lit={lit}
            onChange={update}
            onTogglePlay={() => {
              if (playing) {
                setPlaying(false);
                return;
              }
              setScene((current) => ({ ...current, hour: 5 }));
              setPlaying(true);
            }}
          />
        </div>
      </div>

      <YearStrip hours={hours} month={scene.month} onMonth={(month) => update({ month })} />
    </main>
  );
}
