export type City = {
  id: string;
  name: string;
  latitude: number;
  longitude: number;
  timeZone: number;
};

export const cities = [
  { id: "sao-paulo", name: "São Paulo", latitude: -23.55, longitude: -46.63, timeZone: -3 },
  {
    id: "rio-de-janeiro",
    name: "Rio de Janeiro",
    latitude: -22.91,
    longitude: -43.17,
    timeZone: -3,
  },
  {
    id: "belo-horizonte",
    name: "Belo Horizonte",
    latitude: -19.92,
    longitude: -43.94,
    timeZone: -3,
  },
  { id: "brasilia", name: "Brasília", latitude: -15.79, longitude: -47.88, timeZone: -3 },
  { id: "salvador", name: "Salvador", latitude: -12.98, longitude: -38.5, timeZone: -3 },
  { id: "recife", name: "Recife", latitude: -8.05, longitude: -34.88, timeZone: -3 },
  { id: "fortaleza", name: "Fortaleza", latitude: -3.73, longitude: -38.53, timeZone: -3 },
  { id: "belem", name: "Belém", latitude: -1.46, longitude: -48.5, timeZone: -3 },
  { id: "sao-luis", name: "São Luís", latitude: -2.53, longitude: -44.3, timeZone: -3 },
  { id: "manaus", name: "Manaus", latitude: -3.12, longitude: -60.02, timeZone: -4 },
  { id: "curitiba", name: "Curitiba", latitude: -25.43, longitude: -49.27, timeZone: -3 },
  { id: "florianopolis", name: "Florianópolis", latitude: -27.6, longitude: -48.55, timeZone: -3 },
  { id: "porto-alegre", name: "Porto Alegre", latitude: -30.03, longitude: -51.23, timeZone: -3 },
  { id: "goiania", name: "Goiânia", latitude: -16.69, longitude: -49.26, timeZone: -3 },
  { id: "cuiaba", name: "Cuiabá", latitude: -15.6, longitude: -56.1, timeZone: -4 },
  { id: "campo-grande", name: "Campo Grande", latitude: -20.47, longitude: -54.62, timeZone: -4 },
  { id: "vitoria", name: "Vitória", latitude: -20.32, longitude: -40.29, timeZone: -3 },
  { id: "natal", name: "Natal", latitude: -5.78, longitude: -35.2, timeZone: -3 },
  { id: "porto-velho", name: "Porto Velho", latitude: -8.76, longitude: -63.9, timeZone: -4 },
  { id: "rio-branco", name: "Rio Branco", latitude: -9.97, longitude: -67.81, timeZone: -5 },
] as const satisfies readonly City[];

export type CityId = (typeof cities)[number]["id"];

export function findCity(id: string): City {
  return cities.find((city) => city.id === id) ?? cities[0];
}
