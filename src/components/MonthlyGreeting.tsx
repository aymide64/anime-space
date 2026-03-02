import { useState, useEffect } from "react";
import { X, Sparkles } from "lucide-react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP);

export default function MonthlyGreeting() {
  const [isVisible, setIsVisible] = useState(false);
  const [greeting, setGreeting] = useState("");
  const [subtext, setSubtext] = useState("");

  useEffect(() => {
    const now = new Date();
    const day = now.getDate();
    const hour = now.getHours();
    const year = now.getFullYear();
    const monthIndex = now.getMonth();
    const monthName = now.toLocaleString('default', { month: 'long' });
    const currentYearMonth = `${year}-${monthIndex}`;
    
    // Check if already dismissed this month
    const dismissedMonth = localStorage.getItem('dismissedMonth');
    if (dismissedMonth === currentYearMonth) {
      return;
    }

    let timeGreeting = "Good Evening";
    if (hour < 12) timeGreeting = "Good Morning";
    else if (hour < 18) timeGreeting = "Good Afternoon";

    if (day >= 1 && day <= 3) {
      setGreeting(`Happy New Month!`);
      setSubtext(`Welcome to ${monthName}. ${timeGreeting}, fellow Otaku.`);
      setIsVisible(true);
    } else {
      setGreeting(timeGreeting);
      setSubtext(`Enjoy your ${monthName} anime journey.`);
      setIsVisible(true);
    }
  }, []);

  const handleDismiss = () => {
    const now = new Date();
    const currentYearMonth = `${now.getFullYear()}-${now.getMonth()}`;
    localStorage.setItem('dismissedMonth', currentYearMonth);
    setIsVisible(false);
  };

  useGSAP(() => {
    if (isVisible) {
      gsap.fromTo(".greeting-card",
        { y: 100, opacity: 0, scale: 0.9 },
        { y: 0, opacity: 1, scale: 1, duration: 1, ease: "elastic.out(1, 0.75)", delay: 2 }
      );
    }
  }, { dependencies: [isVisible] });

  if (!isVisible) return null;

  return (
    <div className="fixed bottom-20 right-8 z-[60] pointer-events-none">
      <div className="greeting-card pointer-events-auto relative p-6 rounded-2xl glass border border-neon-cyan/30 shadow-[0_0_30px_rgba(34,211,238,0.2)] max-w-xs overflow-hidden group">
        {/* Animated Background Glow */}
        <div className="absolute inset-0 bg-gradient-to-br from-neon-cyan/10 via-transparent to-neon-purple/10 opacity-50 group-hover:opacity-100 transition-opacity duration-500" />
        
        <button 
          onClick={handleDismiss}
          className="absolute top-2 right-2 p-1 text-white/40 hover:text-white transition-colors z-10"
        >
          <X size={16} />
        </button>

        <div className="relative z-10 flex flex-col items-center text-center gap-3">
          <div className="p-3 rounded-full bg-neon-cyan/20 text-neon-cyan animate-bounce">
            <Sparkles size={24} />
          </div>
          <div>
            <h3 className="text-lg font-display font-bold text-glow">
              {greeting}
            </h3>
            <p className="text-[10px] font-mono text-white/60 uppercase tracking-widest mt-1">
              {subtext}
            </p>
          </div>
          <p className="text-sm text-white/80 font-light italic">
            "May your watchlist grow and your favorite characters survive this month."
          </p>
          <div className="w-full h-[1px] bg-gradient-to-r from-transparent via-neon-cyan/50 to-transparent my-1" />
          <p className="text-[10px] font-mono text-neon-cyan/60 uppercase tracking-tighter">
            Anime-Space Spotlight
          </p>
        </div>
      </div>
    </div>
  );
}
