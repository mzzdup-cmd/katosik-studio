import type { Metadata } from "next";
import { LesnayaTochkaLanding } from "@/components/demo/LesnayaTochkaLanding";
import { SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Лесная точка — демонстрационный лендинг турбазы | KATOSIK STUDIO",
  description:
    "Демонстрационный концепт цифровой упаковки турбазы от KATOSIK STUDIO: лендинг, визуальная система и пример подачи загородного бизнеса.",
  alternates: { canonical: "/demo/lesnaya-tochka" },
  robots: { index: true, follow: true },
  openGraph: {
    title: "Лесная точка — демонстрационный лендинг турбазы",
    description:
      "Демонстрационный концепт цифровой упаковки турбазы от KATOSIK STUDIO.",
    url: `${SITE_URL}/demo/lesnaya-tochka`,
    type: "website",
    images: [
      {
        url: "/demo/lesnaya-tochka/hero.jpg",
        width: 1672,
        height: 941,
        alt: "Демонстрационный концепт турбазы Лесная точка",
      },
    ],
  },
};

export default function LesnayaTochkaPage() {
  return <LesnayaTochkaLanding />;
}
