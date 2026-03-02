import { useEffect, useState, useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP);

export default function LoadingScreen({ onComplete }: { onComplete: () => void, key?: string }) {
  const [progress, setProgress] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);
  const logoRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(timer);
          gsap.to(containerRef.current, {
            opacity: 0,
            duration: 1.2,
            ease: "expo.inOut",
            onComplete: onComplete
          });
          return 100;
        }
        return prev + 1;
      });
    }, 20);

    return () => clearInterval(timer);
  }, [onComplete]);

  useGSAP(() => {
    // Elegant entrance for the whole logo container
    gsap.fromTo(logoRef.current, 
      { opacity: 0, scale: 0.95, filter: "blur(10px)" },
      { opacity: 1, scale: 1, filter: "blur(0px)", duration: 1.5, ease: "expo.out" }
    );
  }, { scope: containerRef });

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-space-black"
    >
      <div ref={logoRef} className="relative flex flex-col items-center">
        {/* The "ANIMESPACE" text as a loader */}
        <div className="relative text-3xl md:text-5xl font-display font-black tracking-[0.8em] md:tracking-[1.2em] select-none">
          {/* Background Text (Empty/Muted) */}
          <span className="text-white/5 uppercase">
            ANIMESPACE
          </span>
          
          {/* Foreground Text (Filling up) */}
          <div 
            className="absolute inset-0 text-white uppercase overflow-hidden transition-all duration-300 ease-out whitespace-nowrap"
            style={{ width: `${progress}%` }}
          >
            <span className="text-glow">
              ANIMESPACE
            </span>
          </div>
        </div>

        {/* Minimal Progress Percentage */}
        <div className="mt-8 flex flex-col items-center gap-2">
          <div className="h-[1px] w-32 bg-white/5 relative overflow-hidden">
            <div 
              className="absolute inset-y-0 left-0 bg-neon-cyan/50 transition-all duration-300 ease-out"
              style={{ width: `${progress}%` }}
            />
          </div>
          <span className="font-mono text-[9px] uppercase tracking-[0.6em] text-white/20">
            {progress.toString().padStart(3, '0')}%
          </span>
        </div>
      </div>

      {/* Subtle background atmosphere */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(34,211,238,0.02)_0%,transparent_70%)] pointer-events-none" />
    </div>
  );
}
