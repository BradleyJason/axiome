import SectionHero from "@/components/sections/SectionHero";
import TransitionArcHero from "@/components/sections/TransitionArcHero";
import SectionPhilosophieTarifaire from "@/components/sections/SectionPhilosophieTarifaire";
import SectionServices from "@/components/sections/SectionServices";
import MarqueeEditorial from "@/components/sections/MarqueeEditorial";
import SectionProcessus from "@/components/sections/SectionProcessus";
import SectionRealisations from "@/components/sections/SectionRealisations";
import SectionFondateur from "@/components/sections/SectionFondateur";
import SectionReassurance from "@/components/sections/SectionReassurance";
import TransitionArcMaintenanceProcessus from "@/components/sections/TransitionArcMaintenanceProcessus";
import SectionFAQ from "@/components/sections/SectionFAQ";
import SectionContact from "@/components/sections/SectionContact";

export default function Home() {
  return (
    <main>
      <SectionHero />
      <TransitionArcHero />
      <SectionPhilosophieTarifaire />
      <SectionServices />
      <MarqueeEditorial />
      <SectionProcessus />
      <SectionRealisations />
      <SectionFondateur />
      <SectionReassurance />
      <TransitionArcMaintenanceProcessus />
      <SectionFAQ />
      <SectionContact />
    </main>
  );
}
