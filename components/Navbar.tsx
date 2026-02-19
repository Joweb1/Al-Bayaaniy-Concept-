import React, { useState, useEffect, useRef, useLayoutEffect } from 'react';
import { ArrowUpRight } from 'lucide-react';
import gsap from 'gsap';

interface FlipLinkProps {
  href: string;
  children: React.ReactNode;
  onClick?: (e: React.MouseEvent<HTMLAnchorElement>) => void;
}

const FlipLink: React.FC<FlipLinkProps> = ({ href, children, onClick }) => {
  return (
    <a 
      href={href}
      onClick={onClick}
      className="relative block overflow-hidden text-sm font-medium uppercase tracking-widest group cursor-pointer text-white w-fit"
    >
      <div className="transition-transform duration-500 ease-[cubic-bezier(0.76,0,0.24,1)] group-hover:-translate-y-full">
        <span className="block py-1">{children}</span>
      </div>
      <div className="absolute top-0 left-0 w-full h-full transition-transform duration-500 ease-[cubic-bezier(0.76,0,0.24,1)] translate-y-full group-hover:translate-y-0">
        <span className="block py-1 text-orange-500 font-bold">{children}</span>
      </div>
    </a>
  );
};

interface MobileNavLinkProps {
  href: string;
  title: string;
  onClick?: (e: React.MouseEvent<HTMLAnchorElement>) => void;
}

const MobileNavLink: React.FC<MobileNavLinkProps> = ({ href, title, onClick }) => {
  return (
    <div className="overflow-hidden">
      <a 
        href={href}
        onClick={onClick}
        className="mobile-nav-link block text-5xl md:text-7xl font-oswald font-bold uppercase leading-tight py-2 transition-all duration-300"
      >
        {title}
      </a>
    </div>
  );
}

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // GSAP Animation for Mobile Menu
  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      if (isOpen) {
        // Animate Menu In
        gsap.to(menuRef.current, {
          y: '0%',
          duration: 0.8,
          ease: "power4.inOut"
        });
        
        // Animate Links In
        gsap.fromTo(".mobile-nav-link", 
          { y: 150, skewY: 10, opacity: 0 },
          {
            y: 0,
            skewY: 0,
            opacity: 1,
            duration: 1,
            stagger: 0.1,
            ease: "power4.out",
            delay: 0.3
          }
        );
      } else {
        // Animate Menu Out
        gsap.to(menuRef.current, {
          y: '-100%',
          duration: 0.8,
          ease: "power4.inOut",
          force3D: true
        });
      }
    }, menuRef);
    return () => ctx.revert();
  }, [isOpen]);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setIsOpen(false);
    
    // Check if we are already on the hash, if so, just scroll top
    if (window.location.hash === href) {
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
    }

    // Update hash which triggers the App router
    window.location.hash = href;
  };

  const links = [
    { name: 'Home', href: '#hero' },
    { name: 'About', href: '#about' },
    { name: 'Services', href: '#services' },
    { name: 'Success', href: '#success' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <>
      <nav 
        className={`
          fixed top-0 left-0 right-0 z-50 transition-all duration-500 ease-[cubic-bezier(0.76,0,0.24,1)]
          ${scrolled ? 'py-4' : 'py-8'}
        `}
      >
        <div 
          className={`
            mx-auto px-6 py-3 flex items-center justify-between rounded-full transition-all duration-500
            ${scrolled 
              ? 'bg-black/70 backdrop-blur-xl border border-white/10 shadow-lg shadow-orange-500/5 max-w-5xl mx-4 lg:mx-auto' 
              : 'bg-transparent max-w-7xl mx-4 md:mx-12'
            }
          `}
        >
          {/* Logo */}
          <a 
            href="#hero" 
            onClick={(e) => handleNavClick(e, '#hero')}
            className="relative z-50 flex items-center gap-2 group cursor-pointer text-white"
          >
             <div className="w-10 h-10 rounded-lg overflow-hidden shadow-lg group-hover:rotate-12 transition-transform duration-300 bg-white">
               <img 
                src="https://github.com/Joweb1/Jovibe-images/raw/refs/heads/main/ALBayaaniyLogo.jpg" 
                alt="AL Bayaaniy Logo" 
                className="w-full h-full object-cover"
               />
             </div>
             <span className="font-oswald font-bold text-lg tracking-wider text-white mix-blend-difference group-hover:text-orange-500 transition-colors">
               AL BAYAANIY
             </span>
          </a>

          {/* Desktop Links */}
          <div className="hidden md:flex items-center gap-8">
            {links.map((link) => (
              <FlipLink 
                key={link.name} 
                href={link.href} 
                onClick={(e) => handleNavClick(e, link.href)}
              >
                {link.name}
              </FlipLink>
            ))}
            <a 
              href="#contact" 
              onClick={(e) => handleNavClick(e, '#contact')}
              className="bg-white text-black px-6 py-2.5 rounded-full text-xs font-bold uppercase tracking-widest hover:bg-orange-500 hover:text-white transition-all duration-300 hover:scale-105 flex items-center gap-2 shadow-lg hover:shadow-orange-500/20"
            >
              Let's Talk <ArrowUpRight size={14} />
            </a>
          </div>

          {/* Mobile Toggle */}
          <button 
            className="md:hidden relative z-50 w-12 h-12 flex items-center justify-center rounded-full bg-white/10 hover:bg-white/20 transition-colors backdrop-blur-sm border border-white/5"
            onClick={() => setIsOpen(!isOpen)}
          >
             <div className="relative w-6 h-6 flex flex-col justify-center gap-1.5 overflow-hidden">
               <span className={`block w-full h-[2px] bg-white transition-transform duration-500 ease-in-out ${isOpen ? 'rotate-45 translate-y-[7px]' : ''}`} />
               <span className={`block w-full h-[2px] bg-white transition-transform duration-500 ease-in-out ${isOpen ? 'translate-x-full opacity-0' : ''}`} />
               <span className={`block w-full h-[2px] bg-white transition-transform duration-500 ease-in-out ${isOpen ? '-rotate-45 -translate-y-[7px]' : ''}`} />
             </div>
          </button>
        </div>
      </nav>

      {/* Full Screen Mobile Menu Overlay */}
      <div 
        ref={menuRef}
        className="fixed inset-0 bg-neutral-950 z-40 flex flex-col justify-center items-center -translate-y-full"
      >
         {/* Background decoration */}
         <div className="absolute inset-0 opacity-20 pointer-events-none bg-[url('https://grainy-gradients.vercel.app/noise.svg')] mix-blend-overlay"></div>
         <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-orange-600/10 rounded-full blur-[120px] pointer-events-none animate-pulse"></div>

         <div className="relative z-10 flex flex-col items-center gap-2 w-full px-8">
           <div className="mb-8 text-orange-500 font-script text-3xl -rotate-6">Navigation</div>
            {links.map((link) => (
              <MobileNavLink 
                key={link.name} 
                href={link.href} 
                title={link.name} 
                onClick={(e) => handleNavClick(e, link.href)}
              />
            ))}
         </div>

         <div className="absolute bottom-12 text-gray-500 text-xs uppercase tracking-widest flex flex-col items-center gap-3">
            <span>Get in touch</span>
            <a href="mailto:contact@albayaaniy.com" className="text-white hover:text-orange-500 transition-colors text-lg font-medium">contact@albayaaniy.com</a>
         </div>
      </div>

      <style>{`
        .mobile-nav-link {
          -webkit-text-stroke: 1px rgba(255, 255, 255, 0.5);
          color: transparent;
        }
        .mobile-nav-link:hover {
          -webkit-text-stroke: 0px transparent;
          color: #ffffff;
        }
      `}</style>
    </>
  );
};

export default Navbar;