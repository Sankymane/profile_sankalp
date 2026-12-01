import ChapterNav from "@/components/layout/ChapterNav";
import VideoDiveHero from "@/components/sections/VideoDiveHero";
import CricketSection from "@/components/sections/CricketSection";
import BikesSection from "@/components/sections/BikesSection";
import CarsSection from "@/components/sections/CarsSection";
import PublicSpeakingSection from "@/components/sections/PublicSpeakingSection";
import SymbioteSection from "@/components/sections/SymbioteSection";
import ChessSection from "@/components/sections/ChessSection";
import PhysicsMathsSection from "@/components/sections/PhysicsMathsSection";
import FinanceSection from "@/components/sections/FinanceSection";
import CultureSection from "@/components/sections/CultureSection";
import ProjectsSection from "@/components/sections/ProjectsSection";
import AcademicsSection from "@/components/sections/AcademicsSection";

export default function HomePage() {
  return (
    <>
      <ChapterNav />
      <main className="relative w-full overflow-x-clip">
        <VideoDiveHero />
        <CricketSection />
        <BikesSection />
        <CarsSection />
        <PublicSpeakingSection />
        <SymbioteSection />
        <ChessSection />
        <PhysicsMathsSection />
        <FinanceSection />
        <CultureSection />
        <ProjectsSection />
        <AcademicsSection />
      </main>
    </>
  );
}
