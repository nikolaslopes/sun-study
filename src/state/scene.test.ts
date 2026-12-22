import { describe, expect, it } from "vitest";

import { defaultScene, parseScene, sceneToQuery } from "@/state/scene";

describe("parseScene", () => {
  it("falls back when the query is empty or invalid", () => {
    expect(parseScene(new URLSearchParams())).toEqual(defaultScene);
    expect(parseScene(new URLSearchParams("city=atlantis&hour=99&wall=up")).city).toBe("sao-paulo");
    expect(parseScene(new URLSearchParams("hour=99")).hour).toBe(19);
    expect(parseScene(new URLSearchParams("wall=up")).wall).toBe("north");
  });

  it("round-trips a scene through the query string", () => {
    const scene = { ...defaultScene, city: "recife", month: 8, hour: 15.25, wall: "east" as const };
    expect(parseScene(new URLSearchParams(sceneToQuery(scene)))).toEqual({
      ...scene,
      hour: 15.25,
      width: 1.8,
      sill: 0.9,
    });
  });
});
