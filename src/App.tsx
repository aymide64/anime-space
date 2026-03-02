import { useState, useEffect } from "react";
import { ANIME_DATA, Anime } from "./data";
import LoadingScreen from "./components/LoadingScreen";
import AnimeCarousel from "./components/AnimeCarousel";
import BackgroundTrailer from "./components/BackgroundTrailer";
import AnimeDetail from "./components/AnimeDetail";
import MonthlyGreeting from "./components/MonthlyGreeting";
import { Info } from "lucide-react";

export default function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [activeIndex, setActiveIndex] = useState(0);
  const [selectedAnime, setSelectedAnime] = useState<Anime | null>(null);
  const [isMuted, setIsMuted] = useState(true);

  // Handle keyboard shortcuts
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedAnime(null);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  // Auto-unmute when anime is selected
  useEffect(() => {
    if (selectedAnime) {
      // Small delay to ensure iframe is ready before unmuting
      const timer = setTimeout(() => setIsMuted(false), 500);
      return () => clearTimeout(timer);
    } else {
      setIsMuted(true);
    }
  }, [selectedAnime]);

  return (
    <div className="relative min-h-screen w-full bg-space-black overflow-hidden selection:bg-neon-cyan selection:text-space-black">
      {isLoading ? (
        <LoadingScreen key="loader" onComplete={() => setIsLoading(false)} />
      ) : (
        <main className="relative h-screen w-full">
          {/* Immersive Background */}
          <BackgroundTrailer 
            trailerId={selectedAnime ? selectedAnime.trailerId : ANIME_DATA[activeIndex].trailerId} 
            isVisible={true} 
            isMuted={isMuted}
          />

          {/* Floating UI Elements */}
          <div className="fixed top-0 left-0 w-full p-8 flex justify-between items-start z-40 pointer-events-none">
            <div className="pointer-events-auto flex flex-col gap-1">
              <h1 className="text-2xl font-display font-bold tracking-widest text-glow">
                ANIME<span className="text-neon-cyan">SPACE</span>
              </h1>
              <div className="flex items-center gap-2">
                <div className="h-[1px] w-4 bg-neon-cyan/50" />
                <span className="text-[10px] font-mono tracking-[0.4em] text-neon-cyan/80 uppercase">Weekly Spotlight</span>
              </div>
            </div>

            <div className="flex flex-col items-end gap-2 pointer-events-auto">
              <div className="flex gap-4">
                <button className="p-3 rounded-full glass hover:bg-white/10 transition-colors">
                  <Info size={20} />
                </button>
              </div>
            </div>
          </div>

          {/* Main Carousel Experience */}
          <div className={`h-full transition-all duration-1000 ${selectedAnime ? "opacity-0 scale-95 blur-xl pointer-events-none" : "opacity-100 scale-100 blur-0"}`}>
            <AnimeCarousel 
              items={ANIME_DATA} 
              activeIndex={activeIndex}
              setActiveIndex={setActiveIndex}
              onSelect={(anime) => setSelectedAnime(anime)}
              isPaused={!!selectedAnime}
            />
          </div>

          {/* Detail View Overlay */}
          {selectedAnime && (
            <AnimeDetail 
              anime={selectedAnime} 
              onClose={() => setSelectedAnime(null)} 
              isMuted={isMuted}
              setIsMuted={setIsMuted}
            />
          )}

          {/* Monthly Greeting */}
          {!selectedAnime && <MonthlyGreeting />}

          {/* Bottom Branding */}
          <div className="fixed bottom-0 left-0 w-full p-6 flex justify-center items-end z-40 pointer-events-none">
            <div className="font-mono text-[10px] uppercase tracking-[0.3em] text-center opacity-30">
              © 2026 Anime-Space • Discover Your Next Masterpiece
            </div>
          </div>
        </main>
      )}
    </div>
  );
}
