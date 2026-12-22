import { cities, findCity } from "@/data/cities";
import { placeSpot } from "@/data/furniture";
import { room } from "@/data/room";
import type { Wall } from "@/sun/geometry";

export type View = "plan" | "room";

export type Scene = {
  city: string;
  month: number;
  hour: number;
  wall: Wall;
  width: number;
  sill: number;
  x: number;
  y: number;
  view: View;
};

const walls: readonly Wall[] = ["north", "east", "south", "west"];

export const defaultScene: Scene = {
  city: "sao-paulo",
  month: 6,
  hour: 11,
  wall: "north",
  width: 1.8,
  sill: 0.9,
  x: 2,
  y: 1.6,
  view: "plan",
};

function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}

function readNumber(
  params: URLSearchParams,
  key: string,
  fallback: number,
  min: number,
  max: number,
): number {
  const raw = params.get(key);
  if (raw === null || raw.trim() === "") return fallback;
  const value = Number(raw);
  if (!Number.isFinite(value)) return fallback;
  return clamp(value, min, max);
}

export function parseScene(params: URLSearchParams): Scene {
  const wall = params.get("wall");
  const city = params.get("city");
  const view = params.get("view");
  const spot = placeSpot({
    x: readNumber(params, "x", defaultScene.x, 0.2, room.width - 0.2),
    y: readNumber(params, "y", defaultScene.y, 0.2, room.depth - 0.2),
  });

  return {
    city: city && cities.some((item) => item.id === city) ? city : defaultScene.city,
    month: Math.round(readNumber(params, "month", defaultScene.month, 1, 12)),
    hour: readNumber(params, "hour", defaultScene.hour, 5, 19),
    wall: walls.includes(wall as Wall) ? (wall as Wall) : defaultScene.wall,
    width: readNumber(params, "width", defaultScene.width, 0.6, 3.2),
    sill: readNumber(params, "sill", defaultScene.sill, 0.4, 1.3),
    x: spot.x,
    y: spot.y,
    view: view === "room" ? "room" : "plan",
  };
}

export function sceneToQuery(scene: Scene): string {
  const params = new URLSearchParams();
  params.set("city", findCity(scene.city).id);
  params.set("month", String(Math.round(scene.month)));
  params.set("hour", scene.hour.toFixed(2));
  params.set("wall", scene.wall);
  params.set("width", scene.width.toFixed(1));
  params.set("sill", scene.sill.toFixed(1));
  params.set("x", scene.x.toFixed(2));
  params.set("y", scene.y.toFixed(2));
  params.set("view", scene.view);
  return params.toString();
}
