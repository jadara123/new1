
import React from 'react';
import { SAMPLE_REVIEWS } from './constants';

interface WelcomeScreenProps {
  onStart: () => void;
}

const WelcomeScreen: React.FC<WelcomeScreenProps> = ({ onStart }) => {
  return (
    <div className="h-full flex flex-col items-center justify-between py-12 px-0 bg-[#1a120b] relative overflow-hidden">
      <div className="absolute inset-0 opacity-5 pointer-events-none overflow-hidden flex flex-wrap justify-around">
        {Array.from({ length: 20 }).map((_, i) => (
          <span key={i} className="text-6xl p-4">☕</span>
        ))}
      </div>
      
      <div className="flex flex-col items-center text-center px-8 relative z-10">
        <div className="mb-8 relative">
          <div className="w-32 h-32 bg-[#2D1E17] rounded-full flex items-center justify-center shadow-[0_0_50px_rgba(197,160,89,0.2)] border-2 border-[#c5a059] animate-pulse relative z-10">
             <span className="text-6xl">☕</span>
          </div>
          <div className="absolute inset-0 bg-[#c5a059] rounded-full blur-2xl opacity-10"></div>
        </div>

        <h2 className="text-4xl font-black text-[#f5ebe0] mb-2 tracking-tight">JADARA</h2>
        <p className="text-[#c5a059] text-xs uppercase tracking-[0.3em] font-bold mb-8">Specialty Coffee Experience</p>
        
        <button 
          onClick={onStart}
          className="group relative bg-[#c5a059] hover:bg-[#d4af37] text-[#1a120b] font-black py-5 px-16 rounded-2xl text-xl shadow-[0_15px_45px_rgba(197,160,89,0.3)] transform active:scale-95 transition-all z-20 overflow-hidden"
        >
          <span className="relative z-10">ابدأ طلبك الآن</span>
          <div className="absolute inset-0 bg-white opacity-0 group-hover:opacity-10 transition-opacity"></div>
        </button>
      </div>

      <div className="w-full mt-12 relative z-10">
        <div className="px-8 mb-4 flex items-center justify-between">
          <div className="h-[1px] flex-1 bg-gradient-to-l from-[#3e2723] to-transparent"></div>
          <p className="mx-4 text-[#a1887f] text-[10px] uppercase tracking-[0.2em] font-bold whitespace-nowrap">ماذا يقول زبائننا</p>
          <div className="h-[1px] flex-1 bg-gradient-to-r from-[#3e2723] to-transparent"></div>
        </div>

        <div className="relative w-full overflow-hidden">
          <div className="absolute inset-y-0 left-0 w-20 bg-gradient-to-r from-[#1a120b] to-transparent z-10 pointer-events-none"></div>
          <div className="absolute inset-y-0 right-0 w-20 bg-gradient-to-l from-[#1a120b] to-transparent z-10 pointer-events-none"></div>

          <div className="flex animate-marquee whitespace-nowrap gap-4 py-4">
            {[...SAMPLE_REVIEWS, ...SAMPLE_REVIEWS].map((review, i) => (
              <div 
                key={i} 
                className="inline-block bg-gradient-to-br from-[#2D1E17] to-[#1a120b] border border-[#3e2723] p-5 rounded-2xl min-w-[280px] max-w-[280px] whitespace-normal shadow-lg transition-all hover:border-[#c5a059]/50 hover:shadow-[0_0_20px_rgba(197,160,89,0.1)] group"
              >
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 rounded-full bg-[#3e2723] border border-[#c5a059]/30 flex items-center justify-center text-[#c5a059] font-bold text-sm group-hover:scale-110 transition-transform">
                    {review.user.charAt(0)}
                  </div>
                  <div>
                    <p className="text-[#f5ebe0] text-[11px] font-bold leading-none mb-1">{review.user}</p>
                    <div className="flex text-[#c5a059] text-[10px]">
                      {'★'.repeat(review.rating)}{'☆'.repeat(5-review.rating)}
                    </div>
                  </div>
                </div>
                <p className="text-[#d7ccc8] text-xs leading-relaxed italic opacity-80 group-hover:opacity-100 transition-opacity">
                  "{review.text}"
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        @keyframes marquee {
          0% { transform: translateX(0%); }
          100% { transform: translateX(100%); }
        }
        .animate-marquee {
          animation: marquee 50s linear infinite;
        }
        .animate-marquee:hover {
          animation-play-state: paused;
        }
      `}</style>
      
      <div className="mt-8 flex flex-col items-center text-[#3e2723] relative z-10">
        <div className="w-1 h-1 bg-[#c5a059] rounded-full mb-1"></div>
        <p className="text-[9px] uppercase tracking-[0.5em] font-black opacity-50">Amman • Jordan</p>
      </div>
    </div>
  );
};

export default WelcomeScreen;
