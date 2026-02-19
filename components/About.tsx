import React from 'react';
import SectionWrapper from './SectionWrapper';

const About: React.FC = () => {
  return (
    <SectionWrapper id="about">
      <div className="grid md:grid-cols-2 gap-12 items-center">
        <div className="relative group">
          <div className="absolute inset-0 bg-gradient-to-br from-orange-500 to-red-600 rounded-3xl rotate-3 group-hover:rotate-6 transition-transform duration-500 blur-sm opacity-50"></div>
          <div className="relative h-[400px] md:h-[500px] w-full bg-neutral-900 rounded-3xl overflow-hidden border border-white/10">
            {/* Creator Image */}
            <img 
              src="https://github.com/Joweb1/Jovibe-images/raw/refs/heads/main/ALbayaaniyprofile.jpg" 
              alt="Ridwan Bayaaniy" 
              className="w-full h-full object-cover opacity-80 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent"></div>
            <div className="absolute bottom-6 left-6">
               <p className="font-script text-2xl text-orange-400">The Creator</p>
               <h3 className="text-3xl font-bold font-oswald text-white">Ridwan Bayaaniy</h3>
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-orange-500/30 bg-orange-500/10 text-orange-400 text-xs font-bold uppercase tracking-wider">
            About The Concept
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-white leading-tight">
            Precision in Every Pixel. <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-yellow-400">
              Perfection in Every Print.
            </span>
          </h2>
          <p className="text-gray-400 leading-relaxed text-lg">
            Welcome to <strong className="text-white">AL BAYAANIY CONCEPT</strong>. We are a creative powerhouse dedicated to transforming ideas into tangible masterpieces. From the first digital stroke to the final printed product, we ensure excellence.
          </p>
          <p className="text-gray-400 leading-relaxed">
             Whether it's crafting a unique brand identity, producing custom frames for your most cherished memories, or handling large-scale general printing, our commitment to quality, creativity, and professionalism stands unwavering.
          </p>
          
          <div className="grid grid-cols-2 gap-6 pt-4">
             <div className="border-l-2 border-orange-500 pl-4">
               <h4 className="text-2xl font-bold text-white">100+</h4>
               <p className="text-sm text-gray-500 uppercase tracking-wider">Projects Completed</p>
             </div>
             <div className="border-l-2 border-orange-500 pl-4">
               <h4 className="text-2xl font-bold text-white">5 Star</h4>
               <p className="text-sm text-gray-500 uppercase tracking-wider">Client Satisfaction</p>
             </div>
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
};

export default About;