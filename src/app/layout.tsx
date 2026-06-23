import type { Metadata } from "next";
import { Geist, Noto_Sans_SC } from "next/font/google";
import { AppProviders } from "@/components/providers/AppProviders";
import { DocumentMeta } from "@/components/providers/DocumentMeta";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin", "cyrillic"],
});

const notoSansSC = Noto_Sans_SC({
  variable: "--font-noto-sc",
  subsets: ["latin"],
  weight: ["400", "500", "700"],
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
    <html
      lang="ru"
      className={`${geistSans.variable} ${notoSansSC.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-cream text-ink">
        <AppProviders>
          <DocumentMeta />
          {children}
        </AppProviders>
      </body>
    </html>
  );
}
