import type { Opening, RoomSize, Vec } from "@/sun/geometry";
import { pointReceivesSun } from "@/sun/geometry";
import { solarPosition } from "@/sun/position";

export type HoursInput = {
  latitude: number;
  longitude: number;
  timeZone: number;
  year: number;
  room: RoomSize;
  opening: Opening;
  point: Vec;
};

const step = 1 / 6;

function hoursOnDay(input: HoursInput, month: number): number {
  let hours = 0;

  for (let hour = 5; hour < 19; hour += step) {
    const sun = solarPosition({
      latitude: input.latitude,
      longitude: input.longitude,
      timeZone: input.timeZone,
      year: input.year,
      month,
      day: 15,
      hour,
    });
    if (pointReceivesSun(input.point, input.room, input.opening, sun.altitude, sun.azimuth)) {
      hours += step;
    }
  }

  return Math.round(hours * 10) / 10;
}

export function monthlyDirectHours(input: HoursInput): number[] {
  return Array.from({ length: 12 }, (_, index) => hoursOnDay(input, index + 1));
}
