export type SolarPosition = {
  altitude: number;
  azimuth: number;
  declination: number;
};

export type SolarInput = {
  latitude: number;
  longitude: number;
  timeZone: number;
  year: number;
  month: number;
  day: number;
  hour: number;
};

function radians(degrees: number): number {
  return (degrees * Math.PI) / 180;
}

function degrees(radiansValue: number): number {
  return (radiansValue * 180) / Math.PI;
}

function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}

export function dayOfYear(year: number, month: number, day: number): number {
  const noon = Date.UTC(year, month - 1, day);
  const start = Date.UTC(year, 0, 1);
  return Math.floor((noon - start) / 86_400_000) + 1;
}

// Direction sunlight travels, in a north-up plan: x grows east, y grows south.
export function lightTravel(azimuth: number): { x: number; y: number } {
  const angle = radians(azimuth);
  return { x: -Math.sin(angle), y: Math.cos(angle) };
}

export function solarPosition(input: SolarInput): SolarPosition {
  const day = dayOfYear(input.year, input.month, input.day);
  const gamma = ((2 * Math.PI) / 365) * (day - 1 + (input.hour - 12) / 24);

  const equationOfTime =
    229.18 *
    (0.000075 +
      0.001868 * Math.cos(gamma) -
      0.032077 * Math.sin(gamma) -
      0.014615 * Math.cos(2 * gamma) -
      0.040849 * Math.sin(2 * gamma));

  const declination =
    0.006918 -
    0.399912 * Math.cos(gamma) +
    0.070257 * Math.sin(gamma) -
    0.006758 * Math.cos(2 * gamma) +
    0.000907 * Math.sin(2 * gamma) -
    0.002697 * Math.cos(3 * gamma) +
    0.00148 * Math.sin(3 * gamma);

  const timeOffset = equationOfTime + 4 * input.longitude - 60 * input.timeZone;
  const trueSolarTime = input.hour * 60 + timeOffset;
  const hourAngle = radians(trueSolarTime / 4 - 180);
  const latitude = radians(input.latitude);

  const cosZenith = clamp(
    Math.sin(latitude) * Math.sin(declination) +
      Math.cos(latitude) * Math.cos(declination) * Math.cos(hourAngle),
    -1,
    1,
  );
  const zenith = Math.acos(cosZenith);
  const altitude = 90 - degrees(zenith);

  let azimuth =
    degrees(
      Math.atan2(
        Math.sin(hourAngle),
        Math.cos(hourAngle) * Math.sin(latitude) - Math.tan(declination) * Math.cos(latitude),
      ),
    ) + 180;
  azimuth = ((azimuth % 360) + 360) % 360;

  return {
    altitude,
    azimuth,
    declination: degrees(declination),
  };
}
