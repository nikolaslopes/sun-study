const bearings = [
  "north",
  "northeast",
  "east",
  "southeast",
  "south",
  "southwest",
  "west",
  "northwest",
] as const;

export function compass(azimuth: number): (typeof bearings)[number] {
  const turned = ((azimuth % 360) + 360) % 360;
  const index = Math.round(turned / 45) % 8;
  return bearings[index];
}

export function formatHour(hour: number): string {
  const minutes = Math.round(hour * 60);
  const wrapped = ((minutes % (24 * 60)) + 24 * 60) % (24 * 60);
  const h = Math.floor(wrapped / 60);
  const m = wrapped % 60;
  return `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}`;
}

export function formatDegrees(value: number): string {
  return `${Math.round(value)}°`;
}
