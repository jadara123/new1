
import React from 'react';

interface FinalScreenProps {
  windowNumber: number;
  onReset: () => void;
}

const FinalScreen: React.FC<FinalScreenProps> = ({ windowNumber, onReset }) => {
  return (
    <div className="h-full bg-[#1a120b] flex flex-col items-center justify-center p-6 text-center">
      <div className="relative mb-8">
        <div className="absolute inset-0 bg-[#c5a059] blur-3xl opacity-10 animate-pulse"></div>
        <div className="bg-[#2D1E17] rounded-full w-32 h-32 flex items-center justify-center relative border-4 border-[#c5a059] shadow-2xl mx-auto">
          <span className="text-6xl">🥤</span>
          <div className="absolute -bottom-1 -right-1 bg-[#c5a059] text-[#1a120b] w-8 h-8 rounded-full flex items-center justify-center text-lg font-bold border-4 border-[#1a120b]">✓</div>
        </div>
      </div>
      
      <h2 className="text-3xl font-bold text-[#f5ebe0] mb-4">بالهناء والشفاء!</h2>
      <p className="text-[#a1887f] mb-8">نشكرك على اختيار Jadara Coffee، تم إرسال تقييمك بنجاح.</p>
      
      <div className="bg-[#2D1E17] p-8 rounded-[2.5rem] shadow-2xl w-full mb-12 border border-[#3e2723] relative">
        <p className="text-[#a1887f] text-xs uppercase tracking-[0.3em] mb-2">من فضلك استلم طلبك من:</p>
        <p className="text-5xl font-black text-[#c5a059] mb-2">شباك {windowNumber}</p>
        <div className="h-1 w-20 bg-[#c5a059] mx-auto rounded-full opacity-30"></div>
      </div>

      <button
        onClick={onReset}
        className="w-full bg-[#c5a059] text-[#1a120b] font-black py-5 rounded-2xl hover:bg-[#d4af37] transition-all transform active:scale-95 shadow-[0_10px_30px_rgba(197,160,89,0.3)] text-xl"
      >
        العودة للرئيسية
      </button>

      <div className="mt-16 text-[#3e2723] text-[9px] uppercase tracking-[0.4em]">
        Jadara Coffee Experience • Jordan
      </div>
    </div>
  );
};

export default FinalScreen;
