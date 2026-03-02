import { useEffect, useRef, useState } from "react";
import { Anime } from "../data";
import { X, Play, Info, Users, Clock, ExternalLink, Star, Volume2, VolumeX } from "lucide-react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP);

interface AnimeDetailProps {
  anime: Anime;
  onClose: () => void;
  isMuted: boolean;
  setIsMuted: (muted: boolean) => void;
}

export default function AnimeDetail({ anime, onClose, isMuted, setIsMuted }: AnimeDetailProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const backdropRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const cardImgRef = useRef<HTMLDivElement>(null);
  const [isClosing, setIsClosing] = useState(false);

  const handleClose = () => {
    if (isClosing) return;
    setIsClosing(true);
    
    const tl = gsap.timeline({
      onComplete: onClose
    });

    tl.to(panelRef.current, {
      y: "100%",
      opacity: 0,
      duration: 0.5,
      ease: "power2.in"
    });
    tl.to(backdropRef.current, {
      opacity: 0,
      duration: 0.3
    }, "-=0.3");
  };

  useGSAP(() => {
    const tl = gsap.timeline();

    tl.fromTo(backdropRef.current, 
      { opacity: 0 },
      { opacity: 1, duration: 0.5 }
    );

    tl.fromTo(panelRef.current,
      { y: "100%", opacity: 0 },
      { y: 0, opacity: 1, duration: 0.8, ease: "power3.out" },
      "-=0.3"
    );

    if (cardImgRef.current) {
      tl.fromTo(cardImgRef.current,
        { scale: 0.8, opacity: 0, y: 50 },
        { scale: 1, opacity: 1, y: 0, duration: 0.6, ease: "back.out(1.7)" },
        "-=0.5"
      );
    }

    // Staggered content entrance
    const contentElements = panelRef.current?.querySelectorAll('.animate-in');
    if (contentElements) {
      tl.fromTo(contentElements,
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.5, stagger: 0.1, ease: "power2.out" },
        "-=0.4"
      );
    }
  }, { scope: containerRef });

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 z-50 flex flex-col items-center justify-end"
    >
      {/* Backdrop for closing */}
      <div 
        ref={backdropRef}
        className="absolute inset-0 bg-space-black/40 backdrop-blur-[2px] opacity-0" 
        onClick={handleClose} 
      />

      {/* Content Panel */}
      <div
        ref={panelRef}
        className="relative w-full max-w-4xl h-[85vh] bg-gradient-to-t from-space-black via-space-black/95 to-transparent rounded-t-[3rem] overflow-y-auto no-scrollbar flex flex-col items-center opacity-0 translate-y-full"
      >
        {/* Floating Controls */}
        <div className="sticky top-6 right-6 self-end z-50 flex gap-4 mr-8">
          <button
            onClick={() => setIsMuted(!isMuted)}
            className="p-3 rounded-full glass hover:bg-white/10 transition-colors group relative"
            title={isMuted ? "Unmute Trailer" : "Mute Trailer"}
          >
            {isMuted ? <VolumeX size={24} /> : <Volume2 size={24} className="text-neon-cyan animate-pulse" />}
            <span className="absolute -bottom-8 right-0 whitespace-nowrap text-[8px] font-mono uppercase tracking-widest text-white/40 opacity-0 group-hover:opacity-100 transition-opacity">
              {isMuted ? "Audio Off" : "Audio On"}
            </span>
          </button>
          <button
            onClick={handleClose}
            className="p-3 rounded-full glass hover:bg-white/10 transition-colors"
          >
            <X size={24} />
          </button>
        </div>

        {/* The "Card" at the top */}
        <div 
          ref={cardImgRef}
          className="relative -mt-8 md:-mt-10 lg:-mt-12 mb-6 md:mb-8 w-[200px] md:w-[240px] lg:w-[300px] aspect-[2/3] rounded-2xl overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.5)] border border-white/10 flex-shrink-0"
        >
          <img
            src={anime.coverImage}
            alt={anime.title}
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-space-black/80 to-transparent" />
          <div className="absolute bottom-6 left-6 right-6">
            <h2 className="text-2xl font-display font-bold text-glow leading-tight">
              {anime.title}
            </h2>
          </div>
        </div>

        {/* Details Container */}
        <div className="w-full px-6 md:px-12 lg:px-16 pb-20 space-y-8 md:space-y-12">
          {/* Header Section */}
          <div className="space-y-6 text-center">
            <div className="animate-in flex flex-wrap justify-center gap-2 opacity-0">
              {anime.mood.map((m) => (
                <span key={m} className="px-3 py-1 text-[10px] font-mono uppercase tracking-widest bg-neon-purple/20 text-neon-purple border border-neon-purple/30 rounded-full">
                  {m}
                </span>
              ))}
              <span className="px-3 py-1 text-[10px] font-mono uppercase tracking-widest bg-white/10 text-white/60 border border-white/20 rounded-full">
                {anime.status}
              </span>
            </div>

            <div className="animate-in grid grid-cols-2 md:grid-cols-4 gap-4 text-white/60 font-mono text-[10px] uppercase tracking-widest opacity-0 max-w-2xl mx-auto">
              <div className="flex flex-col gap-1">
                <span className="text-white/30">Episodes</span>
                <div className="flex items-center justify-center gap-2 text-white">
                  <Clock size={14} className="text-neon-cyan" />
                  <span>{anime.episodes}</span>
                </div>
              </div>
              <div className="flex flex-col gap-1">
                <span className="text-white/30">Studio</span>
                <div className="flex items-center justify-center gap-2 text-white">
                  <Users size={14} className="text-neon-cyan" />
                  <span>{anime.studio}</span>
                </div>
              </div>
              <div className="flex flex-col gap-1">
                <span className="text-white/30">Aired</span>
                <div className="flex items-center justify-center gap-2 text-white">
                  <Info size={14} className="text-neon-cyan" />
                  <span>{anime.aired}</span>
                </div>
              </div>
              <div className="flex flex-col gap-1">
                <span className="text-white/30">Rating</span>
                <div className="flex items-center justify-center gap-2 text-yellow-400">
                  <Star size={14} fill="currentColor" />
                  <span>{anime.rating}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Description */}
          <div className="animate-in space-y-4 opacity-0">
            <h3 className="text-sm font-mono uppercase tracking-widest text-neon-cyan flex items-center gap-2">
              <Info size={14} /> Synopsis
            </h3>
            <p className="text-lg text-white/80 leading-relaxed font-light">
              {anime.description}
            </p>
          </div>

          {/* Download Suggestions */}
          <div className="animate-in space-y-4 opacity-0">
            <h3 className="text-sm font-mono uppercase tracking-widest text-neon-purple flex items-center gap-2">
              <ExternalLink size={14} /> Download Suggestions
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {anime.downloadLinks.map((link) => (
                <a 
                  key={link.name}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-4 rounded-xl bg-white/5 border border-white/10 hover:border-neon-purple/50 hover:bg-neon-purple/5 transition-all group flex flex-col gap-1"
                >
                  <span className="text-xs font-bold text-white group-hover:text-neon-purple transition-colors">{link.name}</span>
                  <span className="text-[10px] text-white/40 font-mono">Free Download</span>
                </a>
              ))}
            </div>
          </div>

          {/* Why Watch */}
          <div className="animate-in p-6 rounded-2xl bg-white/5 border border-white/10 space-y-2 opacity-0">
            <h4 className="text-xs font-mono uppercase tracking-widest text-white/40">Recommendation</h4>
            <p className="text-sm italic text-white/70">
              "A must-watch for anyone who appreciates {anime.genres.join(', ')} with a {anime.mood[0].toLowerCase()} atmosphere."
            </p>
          </div>

          {/* Actions */}
          <div className="animate-in flex flex-col sm:flex-row gap-4 pt-8 opacity-0">
            <button className="flex-1 py-4 px-8 rounded-xl bg-neon-cyan text-space-black font-bold flex items-center justify-center gap-2 hover:bg-white transition-colors shadow-[0_0_20px_rgba(34,211,238,0.3)]">
              <Play fill="currentColor" size={18} /> Watch Trailer
            </button>
            <a 
              href={`https://www.google.com/search?q=where+to+watch+${encodeURIComponent(anime.title)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 py-4 px-8 rounded-xl glass font-bold flex items-center justify-center gap-2 hover:bg-white/10 transition-colors"
            >
              <ExternalLink size={18} /> Find Streaming
            </a>
          </div>

          <p className="text-[10px] text-white/20 text-center font-mono uppercase tracking-widest pt-8">
            Anime-Space does not host any video content.
          </p>
        </div>
      </div>
    </div>
  );
}
