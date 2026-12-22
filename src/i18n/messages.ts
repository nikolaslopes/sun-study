import type { CityId } from "@/data/cities";
import type { Locale } from "@/i18n/locales";
import type { Wall } from "@/sun/geometry";

export type Bearing =
  "north" | "northeast" | "east" | "southeast" | "south" | "southwest" | "west" | "northwest";

export type Messages = {
  tagline: string;
  openingRoom: string;
  plan: string;
  room: string;
  github: string;
  language: string;
  roomHint: string;
  planHint: string;
  city: string;
  windowWall: string;
  windowWidth: string;
  sillHeight: string;
  hour: string;
  pause: string;
  simulateDay: string;
  altitude: string;
  from: string;
  spot: string;
  inSun: string;
  inShade: string;
  directSun: string;
  monthHours: string;
  floorPlan: string;
  spotControl: string;
  northMark: string;
  months: readonly [
    string,
    string,
    string,
    string,
    string,
    string,
    string,
    string,
    string,
    string,
    string,
    string,
  ];
  walls: Record<Wall, string>;
  compass: Record<Bearing, string>;
  cities: Record<CityId, string>;
};

const cityNames = {
  "sao-paulo": "São Paulo",
  "rio-de-janeiro": "Rio de Janeiro",
  "belo-horizonte": "Belo Horizonte",
  brasilia: "Brasília",
  salvador: "Salvador",
  recife: "Recife",
  fortaleza: "Fortaleza",
  belem: "Belém",
  "sao-luis": "São Luís",
  manaus: "Manaus",
  curitiba: "Curitiba",
  florianopolis: "Florianópolis",
  "porto-alegre": "Porto Alegre",
  goiania: "Goiânia",
  cuiaba: "Cuiabá",
  "campo-grande": "Campo Grande",
  vitoria: "Vitória",
  natal: "Natal",
  "porto-velho": "Porto Velho",
  "rio-branco": "Rio Branco",
} as const satisfies Record<CityId, string>;

export const messages: Record<Locale, Messages> = {
  en: {
    tagline: "Where the sun lands in a room.",
    openingRoom: "Opening the room…",
    plan: "Plan",
    room: "Room",
    github: "SunStudy source on GitHub",
    language: "Language",
    roomHint:
      "Looking down into the room. Drag to tilt the view. The spot stays where you left it on the plan.",
    planHint: "North is up. Drag the spot, or move it with the arrow keys.",
    city: "City",
    windowWall: "Window wall",
    windowWidth: "Window width",
    sillHeight: "Sill height",
    hour: "Hour",
    pause: "Pause",
    simulateDay: "Simulate the day",
    altitude: "Altitude",
    from: "From",
    spot: "Spot",
    inSun: "In sun",
    inShade: "In shade",
    directSun: "Direct sun on this spot",
    monthHours: "{month}, {hours} hours of direct sun",
    floorPlan: "Floor plan with the sun patch and the spot you are watching",
    spotControl: "Spot on the floor. Drag it, or move it with the arrow keys.",
    northMark: "N",
    months: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
    walls: { north: "North", east: "East", south: "South", west: "West" },
    compass: {
      north: "north",
      northeast: "northeast",
      east: "east",
      southeast: "southeast",
      south: "south",
      southwest: "southwest",
      west: "west",
      northwest: "northwest",
    },
    cities: cityNames,
  },
  "pt-BR": {
    tagline: "Onde o sol cai no cômodo.",
    openingRoom: "Abrindo o cômodo…",
    plan: "Planta",
    room: "Cômodo",
    github: "Código do SunStudy no GitHub",
    language: "Idioma",
    roomHint:
      "Vista de cima do cômodo. Arraste para inclinar. O ponto permanece onde você o deixou na planta.",
    planHint: "O norte fica para cima. Arraste o ponto ou mova-o com as setas.",
    city: "Cidade",
    windowWall: "Parede da janela",
    windowWidth: "Largura da janela",
    sillHeight: "Altura do peitoril",
    hour: "Hora",
    pause: "Pausar",
    simulateDay: "Simular o dia",
    altitude: "Altitude",
    from: "De",
    spot: "Ponto",
    inSun: "No sol",
    inShade: "Na sombra",
    directSun: "Sol direto neste ponto",
    monthHours: "{month}, {hours} horas de sol direto",
    floorPlan: "Planta baixa com a mancha de sol e o ponto que você está observando",
    spotControl: "Ponto no chão. Arraste-o ou mova-o com as setas.",
    northMark: "N",
    months: ["jan", "fev", "mar", "abr", "mai", "jun", "jul", "ago", "set", "out", "nov", "dez"],
    walls: { north: "Norte", east: "Leste", south: "Sul", west: "Oeste" },
    compass: {
      north: "norte",
      northeast: "nordeste",
      east: "leste",
      southeast: "sudeste",
      south: "sul",
      southwest: "sudoeste",
      west: "oeste",
      northwest: "noroeste",
    },
    cities: cityNames,
  },
  fr: {
    tagline: "Où le soleil tombe dans une pièce.",
    openingRoom: "Ouverture de la pièce…",
    plan: "Plan",
    room: "Pièce",
    github: "Code source de SunStudy sur GitHub",
    language: "Langue",
    roomHint:
      "Vue plongeante de la pièce. Faites glisser pour incliner. Le point reste où vous l’avez laissé sur le plan.",
    planHint: "Le nord est en haut. Faites glisser le point, ou déplacez-le avec les flèches.",
    city: "Ville",
    windowWall: "Mur de la fenêtre",
    windowWidth: "Largeur de la fenêtre",
    sillHeight: "Hauteur d’allège",
    hour: "Heure",
    pause: "Pause",
    simulateDay: "Simuler la journée",
    altitude: "Hauteur",
    from: "Direction",
    spot: "Point",
    inSun: "Au soleil",
    inShade: "À l’ombre",
    directSun: "Soleil direct sur ce point",
    monthHours: "{month}, {hours} heures de soleil direct",
    floorPlan: "Plan du sol avec la tache de soleil et le point observé",
    spotControl: "Point au sol. Faites-le glisser, ou déplacez-le avec les flèches.",
    northMark: "N",
    months: [
      "janv.",
      "févr.",
      "mars",
      "avr.",
      "mai",
      "juin",
      "juil.",
      "août",
      "sept.",
      "oct.",
      "nov.",
      "déc.",
    ],
    walls: { north: "Nord", east: "Est", south: "Sud", west: "Ouest" },
    compass: {
      north: "nord",
      northeast: "nord-est",
      east: "est",
      southeast: "sud-est",
      south: "sud",
      southwest: "sud-ouest",
      west: "ouest",
      northwest: "nord-ouest",
    },
    cities: cityNames,
  },
  ja: {
    tagline: "部屋のどこに日が差すか。",
    openingRoom: "部屋を開いています…",
    plan: "平面",
    room: "室内",
    github: "GitHub の SunStudy ソース",
    language: "言語",
    roomHint:
      "部屋を見下ろしています。ドラッグして視点を傾けます。点は平面図で置いた位置のままです。",
    planHint: "北が上です。点をドラッグするか、矢印キーで動かします。",
    city: "都市",
    windowWall: "窓のある壁",
    windowWidth: "窓の幅",
    sillHeight: "窓台の高さ",
    hour: "時刻",
    pause: "一時停止",
    simulateDay: "一日を再生",
    altitude: "高度",
    from: "方位",
    spot: "地点",
    inSun: "日向",
    inShade: "日陰",
    directSun: "この地点の直射日光",
    monthHours: "{month}、直射日光 {hours} 時間",
    floorPlan: "日だまりと観測点のある平面図",
    spotControl: "床の点。ドラッグするか、矢印キーで動かします。",
    northMark: "北",
    months: ["1月", "2月", "3月", "4月", "5月", "6月", "7月", "8月", "9月", "10月", "11月", "12月"],
    walls: { north: "北", east: "東", south: "南", west: "西" },
    compass: {
      north: "北",
      northeast: "北東",
      east: "東",
      southeast: "南東",
      south: "南",
      southwest: "南西",
      west: "西",
      northwest: "北西",
    },
    cities: {
      "sao-paulo": "サンパウロ",
      "rio-de-janeiro": "リオデジャネイロ",
      "belo-horizonte": "ベロオリゾンテ",
      brasilia: "ブラジリア",
      salvador: "サルヴァドール",
      recife: "レシフェ",
      fortaleza: "フォルタレザ",
      belem: "ベレン",
      "sao-luis": "サンルイス",
      manaus: "マナウス",
      curitiba: "クリチバ",
      florianopolis: "フロリアノポリス",
      "porto-alegre": "ポルトアレグレ",
      goiania: "ゴイアニア",
      cuiaba: "クイアバ",
      "campo-grande": "カンポグランデ",
      vitoria: "ヴィトーリア",
      natal: "ナタル",
      "porto-velho": "ポルトベーリョ",
      "rio-branco": "リオブランコ",
    },
  },
};

export function interpolate(template: string, values: Record<string, string>): string {
  return template.replace(/\{(\w+)\}/g, (_, key: string) => values[key] ?? "");
}
