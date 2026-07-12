import type { Metadata } from "next";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { ClientPackageGallery } from "@/components/sections/ClientPackageGallery";

export const metadata: Metadata = {
  title: "Пакет клиента — katosik studio",
  description:
    "Welcome Book, публичная оферта и прайс KATOSIK STUDIO для клиентов.",
};

export default function ClientPackagePage() {
  return (
    <>
      <Header />
      <main className="pt-24 md:pt-28">
        <ClientPackageGallery />
      </main>
      <Footer />
    </>
  );
}
