import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin", "cyrillic"],
});

export const metadata: Metadata = {
  title: "katosik studio — Редизайн карточек Ozon и Wildberries",
  description:
    "Превращаю устаревшие карточки товаров в современные продающие визуалы. Редизайн для Ozon и Wildberries.",
  openGraph: {
    title: "katosik studio — Редизайн карточек маркетплейсов",
    description:
      "Современный визуал вместо перегруженной инфографики. Карточки товаров, которые хочется купить.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ru" className={`${geistSans.variable} h-full antialiased`}>
      <body className="min-h-full bg-cream text-ink">{children}</body>
    </html>
  );
}
