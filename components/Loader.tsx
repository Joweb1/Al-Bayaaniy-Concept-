import React, { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';

interface LoaderProps {
  onComplete: () => void;
}

const Loader: React.FC<LoaderProps> = ({ onComplete }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const barRef = useRef<HTMLDivElement>(null);
  const subRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        onComplete: () => {
          gsap.to(containerRef.current, {
            yPercent: -100,
            duration: 0.8,
            ease: "power4.inOut",
            onComplete: onComplete
          });
        }
      });

      tl.from(textRef.current, {
        y: 100,
        opacity: 0,
        duration: 1,
        ease: "power3.out",
        stagger: 0.1
      })
      .to(barRef.current, {
        width: "100%",
        duration: 1.5,
        ease: "power2.inOut"
      }, "-=0.5")
      .from(subRef.current, {
        opacity: 0,
        y: 20,
        duration: 0.8
      }, "-=1")
      .to([textRef.current, subRef.current, barRef.current], {
        opacity: 0,
        y: -50,
        duration: 0.5,
        delay: 0.2
      });

    }, containerRef);

    return () => ctx.revert();
  }, [onComplete]);

  return (
    <div ref={containerRef} className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-black text-white">
      <div className="relative z-10 flex flex-col items-center overflow-hidden">
        <h1 ref={textRef} className="text-4xl md:text-7xl font-bold tracking-tighter mb-4">
          AL BAYAANIY
        </h1>
        <div className="w-64 h-1 bg-gray-800 rounded-full overflow-hidden mb-4">
          <div ref={barRef} className="h-full w-0 bg-gradient-to-r from-orange-500 via-yellow-400 to-red-500"></div>
        </div>
        <p ref={subRef} className="text-sm md:text-lg font-light tracking-widest text-gray-400 uppercase">
          Concept & Creation
        </p>
      </div>
      
      {/* Background ambient glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-orange-600/20 rounded-full blur-[100px]" />
    </div>
  );
};

export default Loader;