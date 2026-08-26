import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { HeroBusiness } from "@/components/sections/v2/HeroBusiness";
import { BusinessDirections } from "@/components/sections/v2/BusinessDirections";
import { BusinessQuickCheck } from "@/components/sections/v2/BusinessQuickCheck";
import { BusinessProblems } from "@/components/sections/v2/BusinessProblems";
import { BusinessProcess } from "@/components/sections/v2/BusinessProcess";
import { BusinessAbout } from "@/components/sections/v2/BusinessAbout";
import { BusinessCTA } from "@/components/sections/v2/BusinessCTA";
import { KatosikAI } from "@/components/sections/v2/KatosikAI";
import { ServiceOptions } from "@/components/sections/v2/ServiceOptions";
import { LandingService } from "@/components/sections/v2/LandingService";
import { ConceptShowcase } from "@/components/sections/v2/ConceptShowcase";
import { FAQ } from "@/components/sections/v2/FAQ";
import { PackagingShowcase } from "@/components/sections/v2/PackagingShowcase";

export default function Home() {
  return (
    <div className="katosik-public">
      <Header />
      <main>
        <HeroBusiness />
        <BusinessDirections />
        <BusinessProblems />
        <BusinessQuickCheck />
        <KatosikAI />
        <ServiceOptions />
        <BusinessProcess />
        <PackagingShowcase />
        <LandingService />
        <ConceptShowcase />
        <BusinessAbout />
        <FAQ />
        <BusinessCTA />
      </main>
      <Footer />
    </div>
  );
}
