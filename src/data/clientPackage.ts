export type ClientPackageSectionId = "welcome-book" | "public-offer" | "pricing";

export interface ClientPackageSection {
  id: ClientPackageSectionId;
  images: string[];
}

function buildImagePaths(folder: string, count: number): string[] {
  return Array.from({ length: count }, (_, index) => {
    const page = index + 1;
    return `/client-package/${folder}/${page}.png`;
  });
}

export const clientPackageSections: ClientPackageSection[] = [
  {
    id: "welcome-book",
    images: buildImagePaths("welcome-book", 6),
  },
  {
    id: "public-offer",
    images: buildImagePaths("public-offer", 12),
  },
  {
    id: "pricing",
    images: buildImagePaths("pricing", 3),
  },
];
