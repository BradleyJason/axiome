import SectionHero from "@/components/sections/SectionHero";
import SectionServices from "@/components/sections/SectionServices";
import SectionReassurance from "@/components/sections/SectionReassurance";
import SectionProcessus from "@/components/sections/SectionProcessus";
import SectionPhilosophieTarifaire from "@/components/sections/SectionPhilosophieTarifaire";
import SectionFondateur from "@/components/sections/SectionFondateur";
import SectionFAQ from "@/components/sections/SectionFAQ";
import SectionContact from "@/components/sections/SectionContact";

export default function Home() {
  return (
    <main>
      <SectionHero />
      <SectionServices />
      <SectionReassurance />
      <SectionProcessus />
      <SectionPhilosophieTarifaire />
      <SectionFondateur />
      <SectionFAQ />
      <SectionContact />
    </main>
  );
}
