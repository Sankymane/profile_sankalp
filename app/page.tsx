import DesktopOnlyGate from "@/components/layout/DesktopOnlyGate";
import VideoDiveHero from "@/components/sections/VideoDiveHero";

export default function HomePage() {
  return (
    <main className="relative w-full overflow-x-clip">
      <DesktopOnlyGate>
        <VideoDiveHero />
      </DesktopOnlyGate>
    </main>
  );
}
