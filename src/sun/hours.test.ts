import { describe, expect, it } from "vitest";

import { monthlyDirectHours } from "@/sun/hours";

describe("monthlyDirectHours", () => {
  it("gives a north window in São Paulo more sun in June than in December", () => {
    const hours = monthlyDirectHours({
      latitude: -23.55,
      longitude: -46.63,
      timeZone: -3,
      year: 2026,
      room: { width: 4, depth: 5 },
      opening: { wall: "north", width: 1.8, sill: 0.9, height: 1.2 },
      point: { x: 2, y: 1.6 },
    });

    expect(hours).toHaveLength(12);
    expect(hours[5]).toBeGreaterThan(0.5);
    expect(hours[5]).toBeGreaterThan(hours[11]);
  });
});
