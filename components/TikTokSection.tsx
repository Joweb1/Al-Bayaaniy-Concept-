import React from 'react';
import SectionWrapper from './SectionWrapper';
import { Smartphone } from 'lucide-react';

const TikTokSection: React.FC = () => {
  return (
    <SectionWrapper id="collection">
      <div className="relative rounded-[48px] overflow-hidden bg-black border border-neutral-800 p-8 md:p-20 text-center">
        {/* Animated gradients in background */}
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0">
           <div className="absolute top-[-50%] left-[-20%] w-[800px] h-[800px] bg-[#ff0050] rounded-full blur-[150px] opacity-20 animate-pulse"></div>
           <div className="absolute bottom-[-50%] right-[-20%] w-[800px] h-[800px] bg-[#00f2ea] rounded-full blur-[150px] opacity-20 animate-pulse delay-1000"></div>
        </div>

        <div className="relative z-10 flex flex-col items-center gap-8">
           <div className="bg-white/10 p-4 rounded-full backdrop-blur-md mb-2">
             <Smartphone size={32} className="text-white" />
           </div>
           
           <h2 className="text-3xl md:text-5xl font-bold text-white max-w-2xl">
             Connect on <span className="text-[#ff0050]">Tik</span><span className="text-[#00f2ea]">Tok</span>
           </h2>
           <p className="text-gray-400 max-w-lg">
             Scan the code to follow our latest designs, behind-the-scenes framing processes, and print magic.
           </p>

           {/* Scan Card */}
           <div className="relative group w-64 h-64 md:w-80 md:h-80 bg-white rounded-3xl p-4 shadow-2xl transform transition-transform hover:scale-105 hover:rotate-2">
              <div className="w-full h-full bg-black rounded-2xl flex items-center justify-center overflow-hidden relative">
                 {/* QR Code */}
                 <img 
                   src="https://github.com/Joweb1/Jovibe-images/raw/refs/heads/main/albayaaniyscancode.jpg" 
                   alt="TikTok Scan Code" 
                   className="w-full h-full object-cover opacity-90 group-hover:opacity-60 transition-opacity"
                 />
                 <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <span className="bg-white text-black px-4 py-2 rounded-full font-bold text-sm">@RidwanBayaaniy</span>
                 </div>
              </div>
              
              {/* Decorative corners */}
              <div className="absolute top-2 left-2 w-4 h-4 border-t-2 border-l-2 border-black rounded-tl-lg"></div>
              <div className="absolute top-2 right-2 w-4 h-4 border-t-2 border-r-2 border-black rounded-tr-lg"></div>
              <div className="absolute bottom-2 left-2 w-4 h-4 border-b-2 border-l-2 border-black rounded-bl-lg"></div>
              <div className="absolute bottom-2 right-2 w-4 h-4 border-b-2 border-r-2 border-black rounded-br-lg"></div>
           </div>

           <button className="px-8 py-3 rounded-full bg-neutral-800 text-white font-medium hover:bg-neutral-700 transition-colors border border-neutral-700">
             Open in App
           </button>
        </div>
      </div>
    </SectionWrapper>
  );
};

export default TikTokSection;