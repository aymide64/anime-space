import { Anime } from "../data";
import { useState, useRef, useEffect, useLayoutEffect, Dispatch, SetStateAction, TouchEvent } from "react";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP);

interface AnimeCardProps {
  anime: Anime;
  isActive: boolean;
  onClick: () => void;
  key?: string;
}

function AnimeCard({ anime, isActive, onClick }: AnimeCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    if (!innerRef.current) return;

    // Active/Inactive state animation
    gsap.to(innerRef.current, {
      scale: isActive ? 1 : 0.85,
      opacity: isActive ? 1 : 0.4,
      filter: isActive ? "grayscale(0%) blur(0px)" : "grayscale(100%) blur(2px)",
      duration: 0.6,
      ease: "back.out(1.7)",
      overwrite: "auto"
    });

    // Content animation
    if (contentRef.current) {
      gsap.to(contentRef.current, {
        y: isActive ? 0 : 30,
        opacity: isActive ? 1 : 0,
        duration: 0.5,
        delay: isActive ? 0.2 : 0,
        ease: "power3.out"
      });
    }
  }, { dependencies: [isActive], scope: cardRef });

  const handleMouseEnter = () => {
    if (!isActive && innerRef.current) {
      gsap.to(innerRef.current, {
        scale: 0.9,
        opacity: 0.7,
        filter: "grayscale(0%) blur(0px)",
        duration: 0.4,
        ease: "power2.out"
      });
    } else if (isActive && innerRef.current) {
      gsap.to(innerRef.current, {
        scale: 1.02,
        duration: 0.4,
        ease: "power2.out"
      });
    }
  };

  const handleMouseLeave = () => {
    if (!isActive && innerRef.current) {
      gsap.to(innerRef.current, {
        scale: 0.85,
        opacity: 0.4,
        filter: "grayscale(100%) blur(2px)",
        duration: 0.4,
        ease: "power2.inOut"
      });
    } else if (isActive && innerRef.current) {
      gsap.to(innerRef.current, {
        scale: 1,
        duration: 0.4,
        ease: "power2.inOut"
      });
    }
  };

  return (
    <div
      ref={cardRef}
      onClick={onClick}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className={`relative flex-shrink-0 cursor-pointer transition-[width,height] duration-500 ease-out ${
        isActive 
          ? "w-[260px] md:w-[320px] lg:w-[380px] h-[360px] md:h-[440px] lg:h-[520px] z-20" 
          : "w-[180px] md:w-[220px] lg:w-[240px] h-[250px] md:h-[300px] lg:h-[340px] z-10"
      }`}
    >
      {/* Inner Anime-Card Wrapper (GSAP-animated) */}
      <div 
        ref={innerRef}
        className="relative w-full h-full rounded-2xl overflow-hidden glass group origin-center"
      >
        <img
          src={anime.coverImage}
          alt={anime.title}
          className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-space-black via-transparent to-transparent opacity-80" />
        
        {/* Card Content */}
        <div ref={contentRef} className="absolute bottom-0 left-0 p-6 w-full opacity-0 translate-y-8">
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              {anime.genres.slice(0, 2).map((genre) => (
                <span key={genre} className="px-2 py-0.5 text-[10px] uppercase tracking-wider font-mono bg-neon-cyan/20 border border-neon-cyan/30 rounded text-neon-cyan">
                  {genre}
                </span>
              ))}
            </div>
            <h3 className="text-2xl md:text-3xl font-display font-bold leading-tight">
              {anime.title}
            </h3>
            <div className="flex items-center gap-1 text-yellow-400">
              <Star size={14} fill="currentColor" />
              <span className="text-sm font-mono">{anime.rating}</span>
            </div>
          </div>
        </div>

        {/* Active Glow */}
        {isActive && (
          <div className="absolute -inset-1 border-2 border-neon-cyan/50 rounded-2xl pointer-events-none neon-glow-cyan" />
        )}
      </div>
    </div>
  );
}

interface AnimeCarouselProps {
  items: Anime[];
  onSelect: (anime: Anime) => void;
  activeIndex: number;
  setActiveIndex: Dispatch<SetStateAction<number>>;
  isPaused?: boolean;
}

export default function AnimeCarousel({ items, onSelect, activeIndex, setActiveIndex, isPaused }: AnimeCarouselProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const wrapperRef = useRef<HTMLDivElement>(null);
  const bgTextRef = useRef<HTMLHeadingElement>(null);
  const [windowWidth, setWindowWidth] = useState(typeof window !== 'undefined' ? window.innerWidth : 1200);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const autoPlayTimerRef = useRef<NodeJS.Timeout | null>(null);
  
  useEffect(() => {
    const handleResize = () => setWindowWidth(window.innerWidth);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const handlePrev = () => {
    if (isPaused) return;
    setActiveIndex(activeIndex === 0 ? items.length - 1 : activeIndex - 1);
    resetAutoPlay();
  };

  const handleNext = () => {
    if (isPaused) return;
    setActiveIndex((activeIndex + 1) % items.length);
    resetAutoPlay();
  };

  const resetAutoPlay = () => {
    if (autoPlayTimerRef.current) clearInterval(autoPlayTimerRef.current);
    if (isAutoPlaying && !isPaused) {
      autoPlayTimerRef.current = setInterval(() => {
        setActiveIndex((prev) => (prev + 1) % items.length);
      }, 5000);
    }
  };

  useEffect(() => {
    resetAutoPlay();
    return () => {
      if (autoPlayTimerRef.current) clearInterval(autoPlayTimerRef.current);
    };
  }, [isAutoPlaying, items.length]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") handlePrev();
      if (e.key === "ArrowRight") handleNext();
    };
    
    const handleWheel = (e: WheelEvent) => {
      if (isPaused) return;
      if (Math.abs(e.deltaX) > 50) {
        if (e.deltaX > 0) handleNext();
        else handlePrev();
      }
      // Scroll up to open details
      if (e.deltaY < -50) {
        onSelect(items[activeIndex]);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("wheel", handleWheel);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("wheel", handleWheel);
    };
  }, [activeIndex]);

  // Handle background text animation with GSAP
  useGSAP(() => {
    if (bgTextRef.current) {
      gsap.fromTo(bgTextRef.current, 
        { 
          opacity: 0, 
          scale: 1.2, 
          y: 100,
          filter: "blur(20px)"
        },
        { 
          opacity: 0.15, 
          scale: 1, 
          y: 0, 
          filter: "blur(0px)",
          duration: 1.2, 
          ease: "expo.out" 
        }
      );
    }
  }, { dependencies: [activeIndex], scope: containerRef });

  // Calculate the offset for centering the active card
  const isMobile = windowWidth < 768;
  const cardW = isMobile ? 180 : (windowWidth < 1024 ? 220 : 240);
  const activeW = isMobile ? 260 : (windowWidth < 1024 ? 320 : 380);
  const gap = isMobile ? 20 : (windowWidth < 1024 ? 28 : 40);

  const distanceToActiveCenter = activeIndex * (cardW + gap) + (activeW / 2);
  const translateX = (windowWidth / 2) - distanceToActiveCenter;

  const [touchStart, setTouchStart] = useState<number | null>(null);
  const [touchEnd, setTouchEnd] = useState<number | null>(null);
  const [touchYStart, setTouchYStart] = useState<number | null>(null);

  const handleTouchStart = (e: TouchEvent) => {
    setTouchStart(e.targetTouches[0].clientX);
    setTouchYStart(e.targetTouches[0].clientY);
  };

  const handleTouchMove = (e: TouchEvent) => {
    if (isPaused) return;
    setTouchEnd(e.targetTouches[0].clientX);
    
    // Check for swipe up
    if (touchYStart) {
      const yDiff = touchYStart - e.targetTouches[0].clientY;
      if (yDiff > 100) { // Swipe up threshold
        onSelect(items[activeIndex]);
        setTouchYStart(null); // Reset to prevent multiple triggers
      }
    }
  };

  const handleTouchEnd = () => {
    if (isPaused) return;
    if (!touchStart || !touchEnd) return;
    const distance = touchStart - touchEnd;
    const isLeftSwipe = distance > 50;
    const isRightSwipe = distance < -50;
    if (isLeftSwipe) handleNext();
    if (isRightSwipe) handlePrev();
    setTouchStart(null);
    setTouchEnd(null);
    setTouchYStart(null);
  };

  return (
    <div 
      ref={containerRef} 
      className="relative w-full h-full flex flex-col items-center justify-center overflow-hidden pt-24 pb-20 md:pt-32 md:pb-28"
      onMouseEnter={() => setIsAutoPlaying(false)}
      onMouseLeave={() => setIsAutoPlaying(true)}
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
    >
      {/* Dynamic Spotlight Background */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div 
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[100vw] h-[100vh] transition-all duration-1000 ease-out"
          style={{
            background: `radial-gradient(circle at center, rgba(34, 211, 238, 0.15) 0%, transparent 70%)`,
            opacity: 0.5
          }}
        />
      </div>

      {/* Carousel Container */}
      <div className="relative w-full flex items-center justify-start z-10">
        <div
          ref={wrapperRef}
          className="flex items-center gap-6 md:gap-12 transition-transform duration-1000 ease-[cubic-bezier(0.23,1,0.32,1)] will-change-transform"
          style={{ 
            transform: `translateX(${translateX}px)`,
            width: "max-content"
          }}
        >
          {items.map((anime, index) => (
            <AnimeCard
              key={anime.id}
              anime={anime}
              isActive={index === activeIndex}
              onClick={() => {
                if (index === activeIndex) {
                  onSelect(anime);
                } else {
                  setActiveIndex(index);
                }
              }}
            />
          ))}
        </div>
      </div>

      {/* Navigation Controls */}
      <div className="absolute bottom-8 md:bottom-12 left-1/2 -translate-x-1/2 flex items-center gap-6 md:gap-8 z-30">
        <button
          onClick={handlePrev}
          disabled={activeIndex === 0}
          className="p-4 rounded-full glass hover:bg-white/10 transition-colors disabled:opacity-20 disabled:cursor-not-allowed group"
        >
          <ChevronLeft className="group-hover:-translate-x-1 transition-transform" />
        </button>
        
        <div className="flex gap-2">
          {items.map((_, i) => (
            <div
              key={i}
              className={`h-1 transition-all duration-300 rounded-full ${
                i === activeIndex ? "w-8 bg-neon-cyan shadow-[0_0_10px_rgba(34,211,238,0.5)]" : "w-2 bg-white/20"
              }`}
            />
          ))}
        </div>

        <button
          onClick={handleNext}
          disabled={activeIndex === items.length - 1}
          className="p-4 rounded-full glass hover:bg-white/10 transition-colors disabled:opacity-20 disabled:cursor-not-allowed group"
        >
          <ChevronRight className="group-hover:translate-x-1 transition-transform" />
        </button>
      </div>

      {/* Background Text Accent */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 -z-10 pointer-events-none select-none">
        <h2
          ref={bgTextRef}
          className="text-[20vw] font-display font-black whitespace-nowrap uppercase italic opacity-0"
        >
          {items[activeIndex].title.split(' ')[0]}
        </h2>
      </div>
    </div>
  );
}
