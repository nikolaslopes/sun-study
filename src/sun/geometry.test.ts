import { describe, expect, it } from "vitest";

import { furniture } from "@/data/furniture";
import { pointReceivesSun, sunPatch, type Opening, type RoomSize } from "@/sun/geometry";

const room: RoomSize = { width: 4, depth: 5 };

const northWindow: Opening = { wall: "north", width: 2, sill: 1, height: 1 };

function bounds(points: { x: number; y: number }[]) {
  return {
    minX: Math.min(...points.map((point) => point.x)),
    maxX: Math.max(...points.map((point) => point.x)),
    minY: Math.min(...points.map((point) => point.y)),
    maxY: Math.max(...points.map((point) => point.y)),
  };
}

describe("sunPatch", () => {
  it("drops a north window straight into the room when the sun is due north", () => {
    const patch = sunPatch(room, northWindow, 45, 0);
    const box = bounds(patch);

    expect(patch.length).toBeGreaterThanOrEqual(3);
    expect(box.minX).toBeCloseTo(1, 1);
    expect(box.maxX).toBeCloseTo(3, 1);
    expect(box.minY).toBeCloseTo(1, 1);
    expect(box.maxY).toBeCloseTo(2, 1);
  });

  it("leaves the floor dark when the sun is behind a north window", () => {
    expect(sunPatch(room, northWindow, 45, 180)).toEqual([]);
  });

  it("projects an east window westward", () => {
    const patch = sunPatch(room, { wall: "east", width: 2, sill: 1, height: 1 }, 45, 90);
    const box = bounds(patch);

    expect(box.minX).toBeCloseTo(2, 1);
    expect(box.maxX).toBeCloseTo(3, 1);
    expect(box.minY).toBeCloseTo(1.5, 1);
    expect(box.maxY).toBeCloseTo(3.5, 1);
  });
});

describe("pointReceivesSun", () => {
  it("lights the floor between the sill and head projections", () => {
    expect(pointReceivesSun({ x: 2, y: 1.5 }, room, northWindow, 45, 0)).toBe(true);
    expect(pointReceivesSun({ x: 2, y: 0.5 }, room, northWindow, 45, 0)).toBe(false);
    expect(pointReceivesSun({ x: 2, y: 3 }, room, northWindow, 45, 0)).toBe(false);
  });

  it("keeps the floor under the bed in shade", () => {
    const bed = furniture[0];
    expect(
      pointReceivesSun(
        { x: bed.x + bed.width / 2, y: bed.y + 0.2 },
        room,
        { wall: "south", width: 2, sill: 0.4, height: 1.6 },
        30,
        180,
      ),
    ).toBe(false);
  });
});
