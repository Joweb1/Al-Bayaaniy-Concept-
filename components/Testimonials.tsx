import React from 'react';
import SectionWrapper from './SectionWrapper';
import { Quote } from 'lucide-react';

const Testimonials: React.FC = () => {
  return (
    <SectionWrapper className="py-10">
      <div className="flex flex-col items-center justify-center text-center">
        <Quote size={48} className="text-orange-500 mb-6 opacity-50" />
        
        <h3 className="text-2xl md:text-4xl font-light italic text-white leading-normal max-w-3xl mb-8">
          "Everything is well done ... jazakumulah kairan sir 🙏🙏✅💕💞🔥🔥"
        </h3>
        
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-full bg-gradient-to-br from-orange-400 to-red-500 flex items-center justify-center text-white font-bold text-lg">
            C
          </div>
          <div className="text-left">
            <h4 className="text-white font-bold uppercase tracking-wide">Satisfied Client</h4>
            <p className="text-gray-500 text-sm">10th Anniversary Project</p>
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
};

export default Testimonials;