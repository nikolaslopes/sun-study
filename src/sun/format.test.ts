import { describe, expect, it } from "vitest";

import { compass, formatHour } from "@/sun/format";

describe("compass", () => {
  it("names the eight bearings", () => {
    expect(compass(0)).toBe("north");
    expect(compass(350)).toBe("north");
    expect(compass(90)).toBe("east");
    expect(compass(225)).toBe("southwest");
  });
});

describe("formatHour", () => {
  it("prints a 24-hour time", () => {
    expect(formatHour(10)).toBe("10:00");
    expect(formatHour(9.5)).toBe("09:30");
  });
});
