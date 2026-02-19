import React, { useState, useEffect } from 'react';
import Loader from './components/Loader';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import SuccessStory from './components/SuccessStory';
import TikTokSection from './components/TikTokSection';
import Testimonials from './components/Testimonials';
import Contact from './components/Contact';
import AutoScroll from './components/AutoScroll';

const App: React.FC = () => {
  const [loading, setLoading] = useState(true);
  const [currentHash, setCurrentHash] = useState<string>('');
  const [isAutoScrolling, setIsAutoScrolling] = useState(false);

  useEffect(() => {
    // Set initial hash
    const initialHash = window.location.hash || '#hero';
    setCurrentHash(initialHash);

    const handleHashChange = () => {
      const hash = window.location.hash || '#hero';
      setCurrentHash(hash);
    };

    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  // Scroll to top whenever the hash/view changes
  useEffect(() => {
    if (!loading) {
      window.scrollTo({ top: 0, behavior: 'instant' });
      // Stop auto scroll if navigating
      setIsAutoScrolling(false);
    }
  }, [currentHash, loading]);

  const renderContent = () => {
    const hash = currentHash === '' ? '#hero' : currentHash;

    switch (hash) {
      case '#hero':
        return (
          <>
            <Hero 
              isAutoScrolling={isAutoScrolling} 
              onToggleAutoScroll={() => setIsAutoScrolling(!isAutoScrolling)} 
            />
            <About />
            <Services />
            <SuccessStory />
            <TikTokSection />
            <Testimonials />
            <Contact />
          </>
        );
      case '#about':
        return (
          <>
            <div className="pt-24 min-h-screen">
              <About />
            </div>
            <Contact />
          </>
        );
      case '#services':
        return (
          <>
             <Services />
             <Contact />
          </>
        );
      case '#success':
        return (
          <>
            <div className="pt-24 min-h-screen">
              <SuccessStory />
            </div>
            <Contact />
          </>
        );
      case '#collection':
        return (
          <>
            <div className="pt-24 min-h-screen">
              <TikTokSection />
            </div>
            <Contact />
          </>
        );
      case '#contact':
        return (
          <Contact />
        );
      default:
        // Default to Home if unknown hash
        return (
          <>
            <Hero 
              isAutoScrolling={isAutoScrolling} 
              onToggleAutoScroll={() => setIsAutoScrolling(!isAutoScrolling)} 
            />
            <About />
            <Services />
            <SuccessStory />
            <TikTokSection />
            <Testimonials />
            <Contact />
          </>
        );
    }
  };

  return (
    <>
      {loading ? (
        <Loader onComplete={() => setLoading(false)} />
      ) : (
        <main className="min-h-screen bg-black text-white overflow-x-hidden selection:bg-orange-500 selection:text-white">
          <Navbar />
          <AutoScroll isActive={isAutoScrolling} onStop={() => setIsAutoScrolling(false)} />
          <div className="relative z-10">
            {renderContent()}
          </div>
        </main>
      )}
    </>
  );
};

export default App;