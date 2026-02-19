import React from 'react';
import SectionWrapper from './SectionWrapper';
import { Award, Star, CheckCircle } from 'lucide-react';

const SuccessStory: React.FC = () => {
  return (
    <SectionWrapper id="success">
      <div className="rounded-[40px] bg-neutral-900 border border-neutral-800 overflow-hidden relative">
        {/* Background texture */}
        <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, #333 1px, transparent 0)', backgroundSize: '32px 32px' }}></div>
        
        <div className="grid lg:grid-cols-2">
          {/* Image Side */}
          <div className="relative h-[400px] lg:h-auto min-h-[500px]">
             <img 
               src="https://github.com/Joweb1/Jovibe-images/raw/refs/heads/main/ALBayaaniysuccess.jpg" 
               alt="Award Medal Frame Project" 
               className="absolute inset-0 w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
             />
             <div className="absolute inset-0 bg-gradient-to-t from-neutral-900 via-transparent lg:bg-gradient-to-r lg:from-transparent lg:to-neutral-900"></div>
             
             <div className="absolute bottom-8 left-8 bg-black/80 backdrop-blur-md p-4 rounded-xl border border-orange-500/30">
                <div className="flex items-center gap-2 text-orange-400 mb-1">
                   <Award size={20} />
                   <span className="font-bold uppercase text-xs tracking-widest">Featured Project</span>
                </div>
                <p className="text-white font-oswald text-xl">10-Year Anniversary Commemorative Medal</p>
             </div>
          </div>

          {/* Text Side */}
          <div className="p-8 md:p-16 flex flex-col justify-center relative z-10">
            <h3 className="text-orange-500 font-script text-3xl mb-4">Success Story</h3>
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 leading-tight">
              Crafting a Legacy <br />
              <span className="text-gray-500">In Gold & Frame.</span>
            </h2>
            
            <div className="space-y-6 text-gray-300">
              <p>
                "I designed and produced a custom framed award and commemorative medal for a client’s 10-year anniversary celebration."
              </p>
              <p>
                The project was carefully crafted with attention to detail, delivered on time, and met the exact vision of the client. The challenge was to balance the prestige of the award with a modern aesthetic layout.
              </p>
            </div>

            <div className="mt-8 space-y-4">
              <div className="flex items-center gap-4 p-4 rounded-xl bg-white/5 border border-white/10">
                 <div className="bg-green-500/20 p-2 rounded-full text-green-500">
                    <CheckCircle size={20} />
                 </div>
                 <div>
                    <h4 className="text-white font-bold">Client Feedback</h4>
                    <p className="text-sm text-gray-400">"The client was highly impressed and genuinely happy with the final outcome."</p>
                 </div>
              </div>
            </div>

            <div className="mt-8 flex gap-2">
               {[1, 2, 3, 4, 5].map(i => <Star key={i} size={16} className="text-yellow-400 fill-yellow-400" />)}
            </div>
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
};

export default SuccessStory;