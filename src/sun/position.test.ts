import { describe, expect, it } from "vitest";

import { lightTravel, solarPosition } from "@/sun/position";

const saoPaulo = { latitude: -23.55, longitude: -46.63, timeZone: -3 };

describe("solarPosition", () => {
  it("puts the June sun high in the north at noon in São Paulo", () => {
    const sun = solarPosition({ ...saoPaulo, year: 2026, month: 6, day: 21, hour: 12 });

    expect(sun.declination).toBeGreaterThan(23);
    expect(sun.declination).toBeLessThan(23.6);
    expect(sun.altitude).toBeGreaterThan(40);
    expect(sun.altitude).toBeLessThan(48);
    expect(sun.azimuth < 25 || sun.azimuth > 335).toBe(true);
  });

  it("puts the December sun near the zenith at noon in São Paulo", () => {
    const sun = solarPosition({ ...saoPaulo, year: 2026, month: 12, day: 21, hour: 12 });

    expect(sun.declination).toBeLessThan(-23);
    expect(sun.declination).toBeGreaterThan(-23.6);
    expect(sun.altitude).toBeGreaterThan(80);
  });

  it("moves the winter sun from northeast to northwest through the day", () => {
    const morning = solarPosition({ ...saoPaulo, year: 2026, month: 6, day: 21, hour: 9 });
    const noon = solarPosition({ ...saoPaulo, year: 2026, month: 6, day: 21, hour: 12 });
    const afternoon = solarPosition({ ...saoPaulo, year: 2026, month: 6, day: 21, hour: 15 });

    expect(morning.azimuth).toBeGreaterThan(20);
    expect(morning.azimuth).toBeLessThan(80);
    expect(afternoon.azimuth).toBeGreaterThan(280);
    expect(afternoon.azimuth).toBeLessThan(340);
    expect(noon.altitude).toBeGreaterThan(morning.altitude);
    expect(noon.altitude).toBeGreaterThan(afternoon.altitude);
  });
});

describe("lightTravel", () => {
  it("sends light south when the sun is due north", () => {
    const travel = lightTravel(0);
    expect(travel.x).toBeCloseTo(0);
    expect(travel.y).toBeCloseTo(1);
  });

  it("sends light west when the sun is due east", () => {
    const travel = lightTravel(90);
    expect(travel.x).toBeCloseTo(-1);
    expect(travel.y).toBeCloseTo(0);
  });
});
