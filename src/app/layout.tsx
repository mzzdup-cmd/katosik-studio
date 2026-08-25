import type { Metadata } from "next";
import { Geist, Noto_Sans_SC } from "next/font/google";
import { AppProviders } from "@/components/providers/AppProviders";
import { SITE_URL } from "@/lib/site";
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
  metadataBase: new URL(SITE_URL),
  title: "KATOSIK STUDIO — цифровая упаковка офлайн-бизнеса",
  description: "Яндекс Карты, 2ГИС, Telegram, MAX и AI для офлайн-бизнеса. Бесплатный аудит, обучение KATOSIK AI и оформление под ключ.",
  openGraph: {
    title: "KATOSIK STUDIO — цифровая упаковка офлайн-бизнеса",
    description: "Яндекс Карты, 2ГИС, Telegram, MAX и AI для офлайн-бизнеса. Бесплатный аудит, обучение KATOSIK AI и оформление под ключ.",
    url: SITE_URL,
    siteName: "KATOSIK STUDIO",
    locale: "ru_RU",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "KATOSIK STUDIO — цифровая упаковка офлайн-бизнеса",
    description: "Яндекс Карты, 2ГИС, Telegram, MAX и AI для офлайн-бизнеса.",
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
          {children}
        </AppProviders>
      </body>
    </html>
  );
}
