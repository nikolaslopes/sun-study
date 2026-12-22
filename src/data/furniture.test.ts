import { describe, expect, it } from "vitest";

import { furniture, placeSpot, pointInFurniture } from "@/data/furniture";

describe("placeSpot", () => {
  it("keeps the open floor and slides a point off the bed", () => {
    expect(placeSpot({ x: 2, y: 1.6 })).toEqual({ x: 2, y: 1.6 });

    const bed = furniture[0];
    const moved = placeSpot({
      x: bed.x + bed.width / 2,
      y: bed.y + bed.depth / 2,
    });
    expect(pointInFurniture(moved)).toBe(false);
  });
});
