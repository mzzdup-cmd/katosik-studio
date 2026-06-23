export interface ApproachCase {
  id: string;
  number: string;
  imageSrc: string;
  imageWidth: number;
  imageHeight: number;
  imagePosition: "left" | "right";
}

export const approachCases: ApproachCase[] = [
  {
    id: "peeler",
    number: "01",
    imageSrc: "/cases/peeler/after.png",
    imageWidth: 1086,
    imageHeight: 1448,
    imagePosition: "left",
  },
  {
    id: "cream",
    number: "02",
    imageSrc: "/cases/cream/after.png",
    imageWidth: 1086,
    imageHeight: 1448,
    imagePosition: "right",
  },
  {
    id: "nightlight",
    number: "03",
    imageSrc: "/cases/nightlight/after.png",
    imageWidth: 1024,
    imageHeight: 1536,
    imagePosition: "left",
  },
];
