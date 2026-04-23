import SectionHero from "@/components/sections/SectionHero";
import TransitionArcHero from "@/components/sections/TransitionArcHero";
import SectionServices from "@/components/sections/SectionServices";
import MarqueeEditorial from "@/components/sections/MarqueeEditorial";
import SectionReassurance from "@/components/sections/SectionReassurance";
import TransitionArcMaintenanceProcessus from "@/components/sections/TransitionArcMaintenanceProcessus";
import SectionProcessus from "@/components/sections/SectionProcessus";
import TransitionArcProcessusPhilosophie from "@/components/sections/TransitionArcProcessusPhilosophie";
import SectionPhilosophieTarifaire from "@/components/sections/SectionPhilosophieTarifaire";
import SectionFondateur from "@/components/sections/SectionFondateur";
import SectionFAQ from "@/components/sections/SectionFAQ";
import SectionContact from "@/components/sections/SectionContact";

export default function Home() {
  return (
    <main>
      <SectionHero />
      <TransitionArcHero />
      <SectionServices />
      <MarqueeEditorial />
      <SectionReassurance />
      <TransitionArcMaintenanceProcessus />
      <SectionProcessus />
      <TransitionArcProcessusPhilosophie />
      <SectionPhilosophieTarifaire />
      <SectionFondateur />
      <SectionFAQ />
      <SectionContact />
    </main>
  );
}
