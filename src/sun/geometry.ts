import { pointInFurniture } from "@/data/furniture";
import { lightTravel } from "@/sun/position";

export type Wall = "north" | "east" | "south" | "west";

export type Vec = {
  x: number;
  y: number;
};

export type RoomSize = {
  width: number;
  depth: number;
};

export type Opening = {
  wall: Wall;
  width: number;
  sill: number;
  height: number;
};

type Edge = "left" | "right" | "north" | "south";

function radians(degrees: number): number {
  return (degrees * Math.PI) / 180;
}

export function openingSpan(room: RoomSize, opening: Opening): { start: number; end: number } {
  const length = opening.wall === "north" || opening.wall === "south" ? room.width : room.depth;
  const width = Math.min(Math.max(opening.width, 0), length);
  const start = (length - width) / 2;
  return { start, end: start + width };
}

function windowCorners(room: RoomSize, opening: Opening): Array<Vec & { z: number }> {
  const { start, end } = openingSpan(room, opening);
  const sill = opening.sill;
  const head = opening.sill + opening.height;

  if (opening.wall === "north" || opening.wall === "south") {
    const y = opening.wall === "north" ? 0 : room.depth;
    return [
      { x: start, y, z: sill },
      { x: start, y, z: head },
      { x: end, y, z: head },
      { x: end, y, z: sill },
    ];
  }

  const x = opening.wall === "west" ? 0 : room.width;
  return [
    { x, y: start, z: sill },
    { x, y: start, z: head },
    { x, y: end, z: head },
    { x, y: end, z: sill },
  ];
}

function projectToFloor(
  corner: Vec & { z: number },
  altitude: number,
  azimuth: number,
): Vec | null {
  if (altitude <= 1 || altitude >= 89 || corner.z <= 0) return null;
  const distance = corner.z / Math.tan(radians(altitude));
  const travel = lightTravel(azimuth);
  return {
    x: corner.x + distance * travel.x,
    y: corner.y + distance * travel.y,
  };
}

function inside(point: Vec, edge: Edge, room: RoomSize): boolean {
  if (edge === "left") return point.x >= 0;
  if (edge === "right") return point.x <= room.width;
  if (edge === "north") return point.y >= 0;
  return point.y <= room.depth;
}

function crossing(start: Vec, end: Vec, edge: Edge, room: RoomSize): Vec {
  const dx = end.x - start.x;
  const dy = end.y - start.y;

  if (edge === "left" || edge === "right") {
    const x = edge === "left" ? 0 : room.width;
    const t = dx === 0 ? 0 : (x - start.x) / dx;
    return { x, y: start.y + t * dy };
  }

  const y = edge === "north" ? 0 : room.depth;
  const t = dy === 0 ? 0 : (y - start.y) / dy;
  return { x: start.x + t * dx, y };
}

function clip(polygon: Vec[], edge: Edge, room: RoomSize): Vec[] {
  if (polygon.length === 0) return [];
  const next: Vec[] = [];

  for (let index = 0; index < polygon.length; index += 1) {
    const current = polygon[index];
    const previous = polygon[(index + polygon.length - 1) % polygon.length];
    const currentInside = inside(current, edge, room);
    const previousInside = inside(previous, edge, room);

    if (currentInside) {
      if (!previousInside) next.push(crossing(previous, current, edge, room));
      next.push(current);
    } else if (previousInside) {
      next.push(crossing(previous, current, edge, room));
    }
  }

  return next;
}

export function sunPatch(
  room: RoomSize,
  opening: Opening,
  altitude: number,
  azimuth: number,
): Vec[] {
  const projected = windowCorners(room, opening).map((corner) =>
    projectToFloor(corner, altitude, azimuth),
  );
  if (projected.some((point) => point === null)) return [];

  return (["left", "right", "north", "south"] as const).reduce(
    (polygon, edge) => clip(polygon, edge, room),
    projected as Vec[],
  );
}

export function pointReceivesSun(
  point: Vec,
  room: RoomSize,
  opening: Opening,
  altitude: number,
  azimuth: number,
): boolean {
  if (altitude <= 0 || altitude >= 89 || pointInFurniture(point)) return false;

  const toward = lightTravel(azimuth);
  toward.x *= -1;
  toward.y *= -1;

  const verticalWall = opening.wall === "north" || opening.wall === "south";
  const origin = verticalWall ? point.y : point.x;
  const direction = verticalWall ? toward.y : toward.x;
  if (Math.abs(direction) < 1e-8) return false;

  const wall =
    opening.wall === "north"
      ? 0
      : opening.wall === "south"
        ? room.depth
        : opening.wall === "west"
          ? 0
          : room.width;
  const distance = (wall - origin) / direction;
  if (distance <= 0.02) return false;

  const along =
    (verticalWall ? point.x : point.y) + distance * (verticalWall ? toward.x : toward.y);
  const height = distance * Math.tan(radians(altitude));
  const { start, end } = openingSpan(room, opening);
  const margin = 0.02;

  return (
    along >= start - margin &&
    along <= end + margin &&
    height >= opening.sill - margin &&
    height <= opening.sill + opening.height + margin
  );
}
