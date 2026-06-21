import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/sections/Hero";
import { BeforeAfterShowcase } from "@/components/sections/BeforeAfterShowcase";
import { RedesignApproach } from "@/components/sections/RedesignApproach";
import { WhyOldCards } from "@/components/sections/WhyOldCards";
import { Cases } from "@/components/sections/Cases";
import { Approach } from "@/components/sections/Approach";
import { Pricing } from "@/components/sections/Pricing";
import { Reviews } from "@/components/sections/Reviews";
import { About } from "@/components/sections/About";
import { FinalCTA } from "@/components/sections/FinalCTA";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <BeforeAfterShowcase />
        <RedesignApproach />
        <WhyOldCards />
        <Cases />
        <Approach />
        <Pricing />
        <Reviews />
        <About />
        <FinalCTA />
      </main>
      <Footer />
    </>
  );
}
