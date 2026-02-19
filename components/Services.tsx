import React, { useRef, useLayoutEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { 
  Palette, 
  Frame, 
  Coffee, 
  CreditCard, 
  Image as ImageIcon, 
  Type, 
  FileText, 
  Printer, 
  Scissors,
  ArrowRight,
  Sparkles
} from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const slides = [
  {
    id: 'intro',
    type: 'intro',
    title: "Our Expertise",
    subtitle: "Design & Print Solutions",
    description: "Experience the synergy of creativity and precision. Scroll to explore our services.",
    color: "bg-neutral-950",
    accent: "text-orange-500",
    services: []
  },
  {
    id: 'branding',
    type: 'content',
    title: "Brand Identity",
    subtitle: "Visual Strategy",
    description: "We craft logos and brand assets that tell your story with impact and clarity.",
    color: "bg-neutral-900",
    accent: "text-blue-500",
    services: [
      { title: 'Graphics Design', icon: Palette },
      { title: 'Logo Creation', icon: Scissors },
      { title: 'Arabic Typing', icon: Type }
    ]
  },
  {
    id: 'print',
    type: 'content',
    title: "Premium Print",
    subtitle: "High Fidelity",
    description: "From business cards to large format signage, we print with exceptional quality.",
    color: "bg-neutral-950",
    accent: "text-emerald-500",
    services: [
      { title: 'General Printing', icon: Printer },
      { title: 'Invitation Cards', icon: CreditCard },
      { title: 'Receipts & Invoices', icon: FileText }
    ]
  },
  {
    id: 'merch',
    type: 'content',
    title: "Merchandise",
    subtitle: "Custom Gifts",
    description: "Turn memories and brands into tangible products that leave a lasting impression.",
    color: "bg-neutral-900",
    accent: "text-purple-500",
    services: [
      { title: 'Custom Frames', icon: Frame },
      { title: 'Mug Branding', icon: Coffee },
      { title: 'Throw Pillows', icon: ImageIcon }
    ]
  }
];

const Services: React.FC = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const track = trackRef.current;
      const section = sectionRef.current;
      const progress = progressBarRef.current;
      const totalSlides = slides.length;
      
      if (!track || !section) return;

      // 1. Setup Scroll Physics
      // Distance multiplier: Higher = slower scroll.
      const scrollDistance = window.innerWidth * 3.5 * (totalSlides - 1); 

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          pin: true,
          scrub: 1, // Add inertia for premium feel
          snap: {
            snapTo: 1 / (totalSlides - 1),
            duration: { min: 0.2, max: 0.8 }, // Smooth snap
            delay: 0.1,
            ease: "power2.inOut"
          },
          start: "top top",
          end: `+=${scrollDistance}`,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            if (progress) {
              gsap.set(progress, { scaleX: self.progress });
            }
          }
        }
      });

      // 2. Main Track Movement
      // We animate the track linearly over the entire duration.
      // We normalize the timeline duration to (totalSlides - 1) so that time t=1 means exactly slide 2, t=2 means slide 3, etc.
      tl.to(track, {
        xPercent: -100 * (totalSlides - 1) / totalSlides,
        ease: "none",
        duration: totalSlides - 1
      });

      // 3. Content Animations
      // Instead of separate ScrollTriggers, we insert tweens directly into the main timeline
      // to ensure perfect synchronization with the track movement.
      const slideElements = gsap.utils.toArray<HTMLElement>(".service-slide");
      
      slideElements.forEach((slide, i) => {
        const content = slide.querySelector('.slide-content');
        const number = slide.querySelector('.bg-number');
        
        if (!content) return;

        // INITIALIZATION:
        // Force initial state to prevent flashes
        if (i === 0) {
           gsap.set(content, { opacity: 1, scale: 1, filter: "blur(0px)", x: 0 });
        } else {
           gsap.set(content, { opacity: 0, scale: 0.8, filter: "blur(20px)", x: 100 });
        }

        // ENTRANCE ANIMATION (for all except first)
        // Slide i enters as we scroll from (i-1) to i.
        if (i > 0) {
          tl.to(content, {
            opacity: 1,
            scale: 1,
            filter: "blur(0px)",
            x: 0,
            duration: 1, // Takes exactly 1 "unit" of scroll
            ease: "power2.out"
          }, i - 1); // Insert at time = index - 1
        }

        // EXIT ANIMATION (for all except last)
        // Slide i exits as we scroll from i to (i+1).
        if (i < totalSlides - 1) {
          tl.to(content, {
            opacity: 0,
            scale: 0.8,
            filter: "blur(20px)",
            x: -100,
            duration: 1,
            ease: "power2.in"
          }, i); // Insert at time = index
        }

        // Parallax Number Animation
        if (number) {
           // Move number from right to left as the slide passes through
           // It starts entering at i-1 and finishes exiting at i+1
           gsap.set(number, { x: 400 }); // Initial pos
           
           if (i > 0) {
               // Entering phase
               tl.to(number, { x: 0, duration: 1, ease: "none" }, i - 1);
           } else {
               gsap.set(number, { x: 0 }); // First slide starts centered
           }
           
           if (i < totalSlides - 1) {
               // Exiting phase
               tl.to(number, { x: -400, duration: 1, ease: "none" }, i);
           }
        }
      });

    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section 
      id="services" 
      ref={sectionRef} 
      className="relative h-screen w-full overflow-hidden bg-neutral-950"
    >
      {/* Progress Bar */}
      <div className="absolute top-0 left-0 w-full h-1 bg-white/5 z-50">
        <div 
          ref={progressBarRef} 
          className="h-full bg-gradient-to-r from-orange-600 to-orange-400 origin-left scale-x-0 shadow-[0_0_20px_rgba(249,115,22,0.6)]"
        ></div>
      </div>

      <div 
        ref={trackRef} 
        className="flex h-full will-change-transform"
        style={{ width: `${slides.length * 100}vw` }}
      >
        {slides.map((slide, index) => (
          <div 
            key={slide.id} 
            className={`
              service-slide relative w-screen h-full flex items-center justify-center overflow-hidden 
              border-r border-white/5 ${slide.color}
            `}
          >
            {/* Background Texture */}
            <div className="absolute inset-0 opacity-20 pointer-events-none select-none">
                 <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-30 mix-blend-overlay"></div>
                 <div className={`absolute top-0 right-0 w-[800px] h-[800px] bg-gradient-to-b ${slide.id === 'intro' ? 'from-orange-600/10' : 'from-white/5'} to-transparent rounded-full blur-[120px] -translate-y-1/2 translate-x-1/2`}></div>
            </div>

            {/* Content Wrapper - Rigid Container for content */}
            <div className="relative z-10 w-full max-w-7xl px-6 md:px-12">
                <div className="slide-content grid md:grid-cols-12 gap-12 items-center will-change-transform transform-gpu">
                
                {/* Left: Typography */}
                <div className="md:col-span-7 relative">
                    <div className="flex items-center gap-4 mb-6">
                        <span className={`font-bold font-oswald text-6xl md:text-8xl opacity-20 ${slide.accent}`}>0{index + 1}</span>
                        <div className="h-px bg-white/10 w-20"></div>
                        <span className="text-sm uppercase tracking-[0.2em] text-gray-500">{slide.subtitle}</span>
                    </div>

                    <h2 className="text-5xl md:text-8xl font-oswald font-bold text-white mb-8 uppercase leading-[0.9]">
                        {slide.title}
                    </h2>

                    <p className="text-lg md:text-xl text-gray-400 mb-10 max-w-xl leading-relaxed border-l-2 border-white/10 pl-6">
                        {slide.description}
                    </p>

                    {slide.type === 'intro' && (
                        <div className="flex items-center gap-2 text-white/50 text-sm font-mono animate-pulse">
                            <ArrowRight size={16} />
                            <span>SCROLL TO EXPLORE</span>
                        </div>
                    )}
                </div>

                {/* Right: Service List / Decor */}
                <div className="md:col-span-5">
                    {slide.services.length > 0 ? (
                    <div className="grid gap-4">
                        {slide.services.map((s, i) => (
                            <div key={i} className="group flex items-center gap-4 p-4 rounded-xl bg-white/5 border border-white/5 hover:border-white/20 hover:bg-white/10 transition-all duration-300 cursor-default hover:translate-x-2">
                            <div className={`w-10 h-10 rounded-lg bg-black flex items-center justify-center ${slide.accent} group-hover:scale-110 transition-transform`}>
                                <s.icon size={20} />
                            </div>
                            <span className="text-lg font-medium text-gray-300 group-hover:text-white transition-colors">{s.title}</span>
                            <ArrowRight className="ml-auto opacity-0 group-hover:opacity-100 -translate-x-2 group-hover:translate-x-0 transition-all text-white/30" size={16} />
                            </div>
                        ))}
                    </div>
                    ) : (
                    /* Intro Decor */
                    <div className="hidden md:flex justify-center items-center relative">
                        <div className="w-64 h-64 border border-white/10 rounded-full flex items-center justify-center relative animate-[spin_10s_linear_infinite]">
                            <div className="absolute inset-0 border-t border-orange-500 rounded-full opacity-50"></div>
                        </div>
                        <Sparkles className="absolute text-orange-500 animate-pulse" size={32} />
                    </div>
                    )}
                </div>
                </div>
            </div>
            
            {/* Giant Background Number */}
             <div className="bg-number absolute -bottom-[5%] -right-[5%] text-[40vh] font-oswald font-bold text-white/[0.02] select-none pointer-events-none leading-none z-0">
                {index + 1}
             </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Services;