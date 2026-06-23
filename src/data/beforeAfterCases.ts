export interface BeforeAfterImage {
  src: string;
  width: number;
  height: number;
}

export interface BeforeAfterCase {
  id: string;
  before: BeforeAfterImage;
  after: BeforeAfterImage;
}

export const beforeAfterCases: BeforeAfterCase[] = [
  {
    id: "peeler",
    before: { src: "/cases/peeler/before.webp", width: 1679, height: 734 },
    after: { src: "/cases/peeler/after.png", width: 1086, height: 1448 },
  },
  {
    id: "cream",
    before: { src: "/cases/cream/before.png", width: 1410, height: 1115 },
    after: { src: "/cases/cream/after.png", width: 1086, height: 1448 },
  },
  {
    id: "nightlight",
    before: { src: "/cases/nightlight/before.webp", width: 1692, height: 730 },
    after: { src: "/cases/nightlight/after.png", width: 1024, height: 1536 },
  },
];
