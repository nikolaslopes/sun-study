import { room } from "@/data/room";
import type { Vec } from "@/sun/geometry";

export type FurnitureKind = "bed" | "table" | "chair" | "nightstand" | "wardrobe" | "shelf";

export type Furniture = {
  id: string;
  kind: FurnitureKind;
  label: string;
  x: number;
  y: number;
  width: number;
  depth: number;
  height: number;
};

export const furniture: Furniture[] = [
  { id: "bed", kind: "bed", label: "Bed", x: 0.45, y: 2.7, width: 1.5, depth: 1.85, height: 0.52 },
  {
    id: "table",
    kind: "table",
    label: "Table",
    x: 2.45,
    y: 2.95,
    width: 1.05,
    depth: 0.72,
    height: 0.74,
  },
  {
    id: "chair",
    kind: "chair",
    label: "Chair",
    x: 2.72,
    y: 2.4,
    width: 0.5,
    depth: 0.46,
    height: 0.84,
  },
  {
    id: "nightstand",
    kind: "nightstand",
    label: "Nightstand",
    x: 2.02,
    y: 3.92,
    width: 0.42,
    depth: 0.42,
    height: 0.5,
  },
  {
    id: "wardrobe",
    kind: "wardrobe",
    label: "Wardrobe",
    x: 0.4,
    y: 0.45,
    width: 0.55,
    depth: 1.35,
    height: 1.9,
  },
  {
    id: "shelf",
    kind: "shelf",
    label: "Shelf",
    x: 3.18,
    y: 0.48,
    width: 0.42,
    depth: 1.2,
    height: 1.55,
  },
];

const margin = 0.16;

function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}

export function pointInFurniture(point: Vec): boolean {
  return furniture.some(
    (item) =>
      point.x >= item.x &&
      point.x <= item.x + item.width &&
      point.y >= item.y &&
      point.y <= item.y + item.depth,
  );
}

export function placeSpot(point: Vec): Vec {
  let next = {
    x: clamp(point.x, 0.2, room.width - 0.2),
    y: clamp(point.y, 0.2, room.depth - 0.2),
  };

  for (const item of furniture) {
    const left = item.x - margin;
    const right = item.x + item.width + margin;
    const north = item.y - margin;
    const south = item.y + item.depth + margin;
    if (next.x <= left || next.x >= right || next.y <= north || next.y >= south) continue;

    const toLeft = next.x - left;
    const toRight = right - next.x;
    const toNorth = next.y - north;
    const toSouth = south - next.y;
    const nearest = Math.min(toLeft, toRight, toNorth, toSouth);

    if (nearest === toLeft) next = { ...next, x: left };
    else if (nearest === toRight) next = { ...next, x: right };
    else if (nearest === toNorth) next = { ...next, y: north };
    else next = { ...next, y: south };

    next = {
      x: clamp(next.x, 0.2, room.width - 0.2),
      y: clamp(next.y, 0.2, room.depth - 0.2),
    };
  }

  return next;
}
