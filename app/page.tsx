import SectionHero from "@/components/sections/SectionHero";
import SectionServices from "@/components/sections/SectionServices";
import SectionReassurance from "@/components/sections/SectionReassurance";
import SectionProcessus from "@/components/sections/SectionProcessus";
import SectionPortfolio from "@/components/sections/SectionPortfolio";
import SectionPhilosophieTarifaire from "@/components/sections/SectionPhilosophieTarifaire";
import SectionTemoignages from "@/components/sections/SectionTemoignages";
import SectionComparaison from "@/components/sections/SectionComparaison";
import SectionAPropos from "@/components/sections/SectionAPropos";
import SectionFAQ from "@/components/sections/SectionFAQ";
import SectionContact from "@/components/sections/SectionContact";

export default function Home() {
  return (
    <main>
      <SectionHero />
      <SectionServices />
      <SectionReassurance />
      <SectionProcessus />
      <SectionPortfolio />
      <SectionPhilosophieTarifaire />
      <SectionTemoignages />
      <SectionComparaison />
      <SectionAPropos />
      <SectionFAQ />
      <SectionContact />
    </main>
  );
}
