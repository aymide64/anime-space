import { useRef, useEffect } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP);

interface BackgroundTrailerProps {
  trailerId: string | null;
  isVisible: boolean;
  isMuted: boolean;
}

export default function BackgroundTrailer({ trailerId, isVisible, isMuted }: BackgroundTrailerProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const trailerRef = useRef<HTMLDivElement>(null);

  const iframeRef = useRef<HTMLIFrameElement>(null);
  const retryTimerRef = useRef<NodeJS.Timeout | null>(null);

  const sendCommand = (func: string, args: any = '') => {
    if (iframeRef.current && iframeRef.current.contentWindow) {
      iframeRef.current.contentWindow.postMessage(JSON.stringify({
        event: 'command',
        func: func,
        args: args
      }), '*');
    }
  };

  const applyAudioState = () => {
    const command = isMuted ? 'mute' : 'unMute';
    sendCommand(command);
    if (!isMuted) {
      sendCommand('setVolume', 100);
      sendCommand('playVideo');
      
      // Retry unmuting after a short delay to ensure it takes effect
      if (retryTimerRef.current) clearTimeout(retryTimerRef.current);
      retryTimerRef.current = setTimeout(() => {
        sendCommand('unMute');
        sendCommand('setVolume', 100);
      }, 1000);
    }
  };

  useEffect(() => {
    applyAudioState();
    return () => {
      if (retryTimerRef.current) clearTimeout(retryTimerRef.current);
    };
  }, [isMuted, trailerId]);

  const handleIframeLoad = () => {
    // Ensure initial state is applied when iframe loads
    applyAudioState();
  };

  useGSAP(() => {
    if (isVisible && trailerId) {
      gsap.fromTo(trailerRef.current, 
        { opacity: 0 },
        {
          opacity: 0.4,
          duration: 1.5,
          delay: 0.8,
          ease: "power2.inOut"
        }
      );
    } else {
      gsap.to(trailerRef.current, {
        opacity: 0,
        duration: 0.8,
        ease: "power2.inOut"
      });
    }
  }, { dependencies: [isVisible, trailerId], scope: containerRef });

  return (
    <div ref={containerRef} className="fixed inset-0 z-0 pointer-events-none overflow-hidden bg-space-black">
      {trailerId && (
        <div
          ref={trailerRef}
          className="absolute inset-0 w-full h-full scale-[1.3] opacity-0"
        >
          <iframe
            ref={iframeRef}
            onLoad={handleIframeLoad}
            className="absolute top-1/2 left-1/2 w-[100vw] h-[100vh] -translate-x-1/2 -translate-y-1/2 pointer-events-none"
            src={`https://www.youtube.com/embed/${trailerId}?autoplay=1&mute=1&controls=0&loop=1&playlist=${trailerId}&showinfo=0&rel=0&modestbranding=1&iv_load_policy=3&enablejsapi=1&disablekb=1&fs=0&autohide=1`}
            allow="autoplay; encrypted-media"
            style={{
              width: '100vw',
              height: '56.25vw', // 16:9 aspect ratio
              minHeight: '100vh',
              minWidth: '177.77vh', // 16:9 aspect ratio
            }}
          />
          {/* Dark/Blur Overlays */}
          <div className="absolute inset-0 bg-space-black/40 backdrop-blur-[2px]" />
          <div className="absolute inset-0 bg-gradient-to-t from-space-black via-transparent to-space-black/60" />
          <div className="absolute inset-0 bg-gradient-to-r from-space-black/80 via-transparent to-space-black/80" />
        </div>
      )}
      
      {/* Static Background when no trailer or not visible */}
      <div 
        className={`absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--color-neon-purple)_0%,_transparent_70%)] transition-opacity duration-1000 ${isVisible ? 'opacity-0' : 'opacity-10'}`} 
      />

      {/* Scanline Effect */}
      <div className="scanline" />
    </div>
  );
}
