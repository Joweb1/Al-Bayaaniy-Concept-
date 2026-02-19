import React, { useEffect, useRef, useState } from 'react';
import { Play, Pause, X } from 'lucide-react';

interface AutoScrollProps {
  isActive: boolean;
  onStop: () => void;
}

const AutoScroll: React.FC<AutoScrollProps> = ({ isActive, onStop }) => {
  const [isPaused, setIsPaused] = useState(false);
  const animationFrameRef = useRef<number | null>(null);
  const accumulatedScroll = useRef(0);
  const waitEndTime = useRef(0);
  const controlsRef = useRef<HTMLDivElement>(null);

  // Reset pause state when active changes
  useEffect(() => {
    if (isActive) {
        setIsPaused(false);
        accumulatedScroll.current = 0;
        waitEndTime.current = 0;
    }
  }, [isActive]);

  useEffect(() => {
    const html = document.documentElement;

    const stopScrolling = () => {
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
        animationFrameRef.current = null;
      }
      html.style.scrollBehavior = 'smooth';
      onStop();
    };

    const performScroll = (time: number) => {
      if (!isActive) return;

      // Loop but don't scroll if paused
      if (isPaused) {
        animationFrameRef.current = requestAnimationFrame(performScroll);
        return;
      }

      // Handle Logic Pauses (e.g. reading time)
      if (time < waitEndTime.current) {
        animationFrameRef.current = requestAnimationFrame(performScroll);
        return;
      }

      const services = document.getElementById('services');
      const about = document.getElementById('about');
      const success = document.getElementById('success');
      
      let speed = 2.0; // Increased Default "Scanning" speed
      let mode = 'scan';

      // 1. Context Awareness: Check where we are

      // Services Section (Pinned Horizontal Scroll)
      if (services) {
        const rect = services.getBoundingClientRect();
        if (rect.top <= 50 && rect.bottom > window.innerHeight) {
          mode = 'swipe';
          speed = 25; // Increased Fast scroll to simulate swipe
        }
      }

      // Reading Sections
      const isReading = (el: HTMLElement | null) => {
          if (!el) return false;
          const rect = el.getBoundingClientRect();
          return rect.top < window.innerHeight * 0.3 && rect.bottom > window.innerHeight * 0.7;
      };

      if ((isReading(about) || isReading(success)) && mode !== 'swipe') {
         mode = 'read';
         speed = 2.5; // Increased Comfortable reading pace
      }

      // 2. Execute Scroll
      window.scrollBy(0, speed);
      accumulatedScroll.current += speed;

      // 3. Rhythm & Pacing
      if (mode === 'swipe') {
        if (accumulatedScroll.current >= window.innerHeight * 0.6) {
           waitEndTime.current = time + 1000; // Reduced pause slightly to match speed
           accumulatedScroll.current = 0;
        }
      } else if (mode === 'read') {
         if (accumulatedScroll.current >= 450) { // Increased reading chunk slightly
            waitEndTime.current = time + 1200; // Reduced pause slightly
            accumulatedScroll.current = 0;
         }
      } else {
        accumulatedScroll.current = 0; 
      }

      // Check if we hit bottom
      if ((window.innerHeight + window.scrollY) >= document.body.offsetHeight - 2) {
        stopScrolling();
        return;
      }

      animationFrameRef.current = requestAnimationFrame(performScroll);
    };

    if (isActive) {
      html.style.scrollBehavior = 'auto'; // Disable CSS smooth scroll
      animationFrameRef.current = requestAnimationFrame(performScroll);
      
      const handleUserInteraction = (e: Event) => {
        // Prevent stopping if interaction is within the controls
        if (controlsRef.current && (e.target as Node) && controlsRef.current.contains(e.target as Node)) {
            return;
        }
        stopScrolling();
      };

      window.addEventListener('wheel', handleUserInteraction);
      window.addEventListener('touchstart', handleUserInteraction);
      window.addEventListener('keydown', handleUserInteraction);
      window.addEventListener('mousedown', handleUserInteraction);

      return () => {
        window.removeEventListener('wheel', handleUserInteraction);
        window.removeEventListener('touchstart', handleUserInteraction);
        window.removeEventListener('keydown', handleUserInteraction);
        window.removeEventListener('mousedown', handleUserInteraction);
        if (animationFrameRef.current) cancelAnimationFrame(animationFrameRef.current);
        html.style.scrollBehavior = 'smooth';
      };
    }
  }, [isActive, onStop, isPaused]);

  if (!isActive) return null;

  return (
    <div 
        ref={controlsRef}
        className="fixed bottom-6 right-6 md:bottom-10 md:right-10 z-[100] flex flex-col items-end gap-3 animate-[slideIn_0.5s_ease-out]"
    >
        {/* Status Label */}
        <div className={`
            flex items-center gap-2 px-3 py-1.5 rounded-full backdrop-blur-md border border-white/10 shadow-lg
            ${isPaused ? 'bg-red-500/10 border-red-500/20' : 'bg-orange-500/10 border-orange-500/20'}
            transition-colors duration-300
        `}>
            <div className={`w-1.5 h-1.5 rounded-full ${isPaused ? 'bg-red-500' : 'bg-orange-500 animate-pulse'}`}></div>
            <span className={`text-[10px] font-bold uppercase tracking-widest ${isPaused ? 'text-red-400' : 'text-orange-400'}`}>
                {isPaused ? 'Paused' : 'Auto Scrolling'}
            </span>
        </div>

        {/* Control Buttons */}
        <div className="flex items-center gap-1 p-1.5 bg-black/80 backdrop-blur-xl border border-white/10 rounded-full shadow-2xl shadow-black/50">
            <button
                onClick={() => setIsPaused(!isPaused)}
                className={`
                    w-12 h-12 flex items-center justify-center rounded-full transition-all duration-300
                    ${isPaused 
                        ? 'bg-white text-black hover:scale-105' 
                        : 'bg-white/5 text-white hover:bg-white/20'
                    }
                `}
                title={isPaused ? "Resume" : "Pause"}
            >
                {isPaused ? <Play size={20} className="fill-current ml-0.5" /> : <Pause size={20} className="fill-current" />}
            </button>
            
            <div className="w-px h-5 bg-white/10 mx-1"></div>

            <button
                onClick={onStop}
                className="w-12 h-12 flex items-center justify-center rounded-full text-white/50 hover:text-white hover:bg-white/10 transition-all duration-300 hover:rotate-90"
                title="Deactivate Auto Scroll"
            >
                <X size={20} />
            </button>
        </div>
        <style>{`
            @keyframes slideIn {
                from { opacity: 0; transform: translateY(20px); }
                to { opacity: 1; transform: translateY(0); }
            }
        `}</style>
    </div>
  );
};

export default AutoScroll;