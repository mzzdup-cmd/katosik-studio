import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { HeroBusiness } from "@/components/sections/v2/HeroBusiness";
import { BusinessDirections } from "@/components/sections/v2/BusinessDirections";
import { BusinessQuickCheck } from "@/components/sections/v2/BusinessQuickCheck";
import { BusinessProblems } from "@/components/sections/v2/BusinessProblems";
import { BusinessProcess } from "@/components/sections/v2/BusinessProcess";
import { BusinessAbout } from "@/components/sections/v2/BusinessAbout";
import { BusinessCTA } from "@/components/sections/v2/BusinessCTA";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <HeroBusiness />
        <BusinessDirections />
        <BusinessQuickCheck />
        <BusinessProblems />
        <BusinessProcess />
        <BusinessAbout />
        <BusinessCTA />
      </main>
      <Footer />
    </>
  );
}
