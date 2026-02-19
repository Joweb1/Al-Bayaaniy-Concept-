import React, { useLayoutEffect, useRef, useState, useEffect } from 'react';
import gsap from 'gsap';
import { MoveRight, Pause, Play } from 'lucide-react';

interface HeroProps {
  isAutoScrolling?: boolean;
  onToggleAutoScroll?: () => void;
}

const heroItems = [
  {
    id: 1,
    text: "WE DESIGN",
    sub: "Identity & UI",
    image: "https://images.unsplash.com/photo-1600607686527-6fb886090705?q=80&w=2000&auto=format&fit=crop",
    color: "from-blue-600 to-cyan-500"
  },
  {
    id: 2,
    text: "WE FRAME",
    sub: "Memories Kept",
    image: "https://images.unsplash.com/photo-1577083552431-6e5fd01aa342?q=80&w=2000&auto=format&fit=crop",
    color: "from-orange-600 to-red-600"
  },
  {
    id: 3,
    text: "WE BRAND",
    sub: "Strategy & Core",
    image: "https://images.unsplash.com/photo-1557804506-669a67965ba0?q=80&w=2000&auto=format&fit=crop",
    color: "from-purple-600 to-pink-600"
  },
  {
    id: 4,
    text: "WE PRINT",
    sub: "High Fidelity",
    image: "https://images.unsplash.com/photo-1562654501-a0ccc0fc3fb1?q=80&w=2000&auto=format&fit=crop",
    color: "from-emerald-600 to-green-500"
  }
];

const MarqueeRow: React.FC<{ text: string; direction: 'left' | 'right'; speed?: number }> = ({ text, direction, speed = 60 }) => {
  const rowRef = useRef<HTMLDivElement>(null);
  
  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.to(rowRef.current, {
        xPercent: direction === 'left' ? -50 : 50,
        repeat: -1,
        duration: speed,
        ease: "linear",
      });
      
      // Initial set for right direction to start correctly
      if (direction === 'right') {
        gsap.set(rowRef.current, { xPercent: -50 });
      }
    }, rowRef);
    return () => ctx.revert();
  }, [direction, speed]);

  return (
    <div className="flex overflow-hidden w-full select-none pointer-events-none opacity-25 z-0">
      <div ref={rowRef} className="flex whitespace-nowrap">
        {[1, 2, 3, 4].map((i) => (
          <span 
            key={i} 
            className="text-[12rem] md:text-[20rem] font-oswald font-bold text-transparent px-8 uppercase leading-none"
            style={{ WebkitTextStroke: '1px #ffffff' }}
          >
            {text}
          </span>
        ))}
      </div>
    </div>
  );
};

const Hero: React.FC<HeroProps> = ({ isAutoScrolling = false, onToggleAutoScroll }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const cursorRef = useRef<HTMLDivElement>(null);
  
  // Start with first item active for auto-play
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const [isAuto, setIsAuto] = useState(true);
  
  // Refs for cursor movement GSAP instances
  const xTo = useRef<gsap.QuickToFunc | null>(null);
  const yTo = useRef<gsap.QuickToFunc | null>(null);

  // Auto-cycle logic
  useEffect(() => {
    if (!isAuto) return;

    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % heroItems.length);
    }, 5000); // Increased to 5s to allow for 3s+ transitions

    return () => clearInterval(interval);
  }, [isAuto]);

  // Sync Cursor Visibility with Active Index
  useEffect(() => {
    if (cursorRef.current) {
      if (activeIndex !== -1) {
        gsap.to(cursorRef.current, { 
          scale: 1, 
          opacity: 1, 
          duration: 1, 
          ease: "power4.out",
          overwrite: 'auto'
        });
      } else {
        gsap.to(cursorRef.current, { 
          scale: 0, 
          opacity: 0, 
          duration: 0.5, 
          ease: "power2.in",
          overwrite: 'auto'
        });
      }
    }
  }, [activeIndex]);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      // 1. Entrance Animation
      const tl = gsap.timeline();
      
      tl.from(".hero-text-row", {
        y: 150,
        opacity: 0,
        skewY: 10,
        duration: 2,
        stagger: 0.15,
        ease: "power4.out"
      })
      .from(".hero-sub-text", {
        opacity: 0,
        y: 20,
        duration: 1.5,
        ease: "power2.out"
      }, "-=1.5")
      .from(".scroll-indicator", {
        opacity: 0,
        y: -20,
        duration: 1.5,
        ease: "power2.out"
      }, "-=1");

      // 2. Cursor Follower Logic
      if (cursorRef.current) {
        // Initialize cursor at center of screen for auto-play mode
        const centerX = window.innerWidth / 2;
        const centerY = window.innerHeight / 2;
        gsap.set(cursorRef.current, { x: centerX, y: centerY });

        xTo.current = gsap.quickTo(cursorRef.current, "x", { duration: 0.4, ease: "power3" });
        yTo.current = gsap.quickTo(cursorRef.current, "y", { duration: 0.4, ease: "power3" });
        const rotateTo = gsap.quickTo(cursorRef.current, "rotation", { duration: 0.8, ease: "power3" });

        const handleMouseMove = (e: MouseEvent) => {
          // Allow cursor to follow mouse even during auto-play for responsiveness
          if (xTo.current && yTo.current) {
             xTo.current(e.clientX);
             yTo.current(e.clientY);
             
             const movementX = e.movementX;
             rotateTo(Math.min(Math.max(movementX * 0.5, -10), 10));
          }
        };

        window.addEventListener("mousemove", handleMouseMove);
        return () => window.removeEventListener("mousemove", handleMouseMove);
      }
    }, containerRef);

    return () => ctx.revert();
  }, []);

  const handleMouseEnter = (index: number) => {
    setIsAuto(false); // Stop auto cycle when interacting
    setActiveIndex(index);
  };

  const handleMouseLeave = () => {
    setIsAuto(true); // Resume auto cycle when leaving
    // We don't reset activeIndex to -1 so the last viewed item stays until next tick
  };

  return (
    <div 
      ref={containerRef} 
      id="hero"
      className="relative min-h-screen w-full bg-neutral-950 flex flex-col justify-center items-center overflow-hidden py-20"
    >
      {/* 1. Dynamic Ambient Background (Layered behind marquee) */}
      <div className="absolute inset-0 pointer-events-none z-0">
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 brightness-100 contrast-150 mix-blend-overlay"></div>
        
        {/* Render ALL blobs and cross-fade opacity for maximum smoothness */}
        {heroItems.map((item, index) => (
          <div 
            key={`blob-${item.id}`}
            className={`
              absolute top-1/2 left-1/2 
              w-[600px] h-[600px] md:w-[1000px] md:h-[1000px] 
              bg-gradient-to-r ${item.color} 
              rounded-full blur-[100px] md:blur-[160px]
              transition-all duration-[3000ms] ease-in-out
              transform -translate-x-1/2 -translate-y-1/2
              ${activeIndex === index ? 'opacity-30 scale-110' : 'opacity-0 scale-90'}
            `} 
          />
        ))}
      </div>

      {/* 2. Animated Marquee Background (Visible on top of blobs) */}
      <div className="absolute inset-0 flex flex-col justify-between pointer-events-none z-0 overflow-hidden">
        <div className="mt-20 transform -rotate-2 scale-110">
           <MarqueeRow text="CREATIVE • DESIGN • PRINT • " direction="left" speed={60} />
        </div>
        <div className="mb-20 transform rotate-2 scale-110">
           <MarqueeRow text="BRANDING • IDENTITY • ART • " direction="right" speed={60} />
        </div>
      </div>

      {/* 3. Floating Image Cursor (Desktop Only) */}
      <div 
        ref={cursorRef}
        className="fixed top-0 left-0 w-[300px] h-[400px] pointer-events-none z-30 hidden md:block rounded-xl overflow-hidden opacity-0 scale-0 -translate-x-1/2 -translate-y-1/2 shadow-2xl border border-white/10"
      >
        {heroItems.map((item, index) => (
           <img 
            key={`cursor-img-${item.id}`}
            src={item.image} 
            alt={item.text}
            className={`
              absolute inset-0 w-full h-full object-cover 
              transition-all duration-[1500ms] ease-[cubic-bezier(0.23,1,0.32,1)] 
              transform 
              ${activeIndex === index ? 'opacity-100 scale-110' : 'opacity-0 scale-100'}
            `}
           />
        ))}
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
        {/* Cursor Label */}
        <div className="absolute bottom-4 left-4 right-4 text-white font-oswald uppercase tracking-widest text-sm flex justify-between items-center">
            <span>View Project</span>
            <MoveRight size={16} />
        </div>
      </div>

      {/* 4. Hero Content */}
      <div className="relative z-20 flex flex-col items-center w-full max-w-7xl px-4">
        
        <div className="hero-sub-text font-script text-orange-500 text-2xl md:text-4xl mb-12 -rotate-6 relative">
          <span className="relative z-10">Concept & Creation</span>
          <div className="absolute -inset-4 bg-orange-500/5 blur-xl -z-10 rounded-full"></div>
        </div>

        <div className="flex flex-col items-center w-full space-y-6 md:space-y-4 perspective-text">
          {heroItems.map((item, index) => (
            <div 
              key={`text-${item.id}`}
              className="group relative w-full text-center cursor-pointer"
              onMouseEnter={() => handleMouseEnter(index)}
              onMouseLeave={handleMouseLeave}
            >
              <div className="hero-text-row overflow-hidden py-2">
                <h1 
                  className={`
                    text-6xl md:text-8xl lg:text-[10rem] leading-[0.85] font-bold font-oswald tracking-tighter 
                    transition-all duration-[1500ms] ease-[cubic-bezier(0.23,1,0.32,1)]
                    ${activeIndex === index 
                      ? 'text-white scale-110 z-10' 
                      : 'text-stroke text-transparent opacity-60 scale-95 hover:opacity-100 hover:scale-100'
                    }
                  `}
                >
                  {item.text}
                </h1>
              </div>

              {/* Subtitle / Description Reveal */}
              <div className={`
                hidden md:flex absolute top-1/2 -translate-y-1/2 right-[15%] items-center gap-4 
                transition-all duration-[1200ms] ease-[cubic-bezier(0.23,1,0.32,1)]
                ${activeIndex === index ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-20 pointer-events-none'}
              `}>
                 <span className="w-16 h-[2px] bg-orange-500"></span>
                 <p className="text-white text-xl font-bold font-oswald tracking-widest uppercase whitespace-nowrap drop-shadow-lg">
                   {item.sub}
                 </p>
              </div>

              {/* Mobile Background Image Fade */}
              <div className={`
                md:hidden absolute inset-0 -z-10 
                transition-opacity duration-[2000ms] ease-in-out
                ${activeIndex === index ? 'opacity-40' : 'opacity-0'}
              `}>
                 <img src={item.image} alt="" className="w-full h-full object-cover rounded-lg blur-[2px]" />
              </div>
            </div>
          ))}
        </div>

        <button 
          onClick={onToggleAutoScroll}
          className="scroll-indicator absolute bottom-[-15vh] md:bottom-[-20vh] left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/30 hover:text-white transition-colors group cursor-pointer"
          aria-label={isAutoScrolling ? "Stop Auto Scroll" : "Start Auto Scroll"}
        >
           <span className={`text-xs uppercase tracking-[0.3em] font-medium transition-colors ${isAutoScrolling ? 'text-orange-500' : ''}`}>
             {isAutoScrolling ? 'Stop Auto' : 'Scroll'}
           </span>
           <div className={`w-[1px] h-12 bg-gradient-to-b from-white/0 via-white/50 to-white/0 overflow-hidden relative transition-all ${isAutoScrolling ? 'bg-orange-500/50 h-16' : ''}`}>
             {!isAutoScrolling && <div className="absolute top-0 left-0 w-full h-1/2 bg-white animate-rain"></div>}
             {isAutoScrolling && <div className="absolute top-0 left-0 w-full h-full bg-orange-500 animate-pulse"></div>}
           </div>
           {isAutoScrolling ? (
             <Pause size={12} className="text-orange-500 animate-bounce" />
           ) : (
             <Play size={10} className="text-white/30 group-hover:text-white transition-colors rotate-90" />
           )}
        </button>
      </div>
      
      <style>{`
        @keyframes rain {
          0% { transform: translateY(-100%); }
          100% { transform: translateY(200%); }
        }
        .animate-rain {
          animation: rain 1.5s infinite cubic-bezier(0.76, 0.05, 0.86, 0.06);
        }
      `}</style>
    </div>
  );
};

export default Hero;