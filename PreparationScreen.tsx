
import React from 'react';
import { OrderItem } from './types';

interface PreparationScreenProps {
  order: OrderItem;
}

const PreparationScreen: React.FC<PreparationScreenProps> = ({ order }) => {
  const getCupSize = () => {
    switch (order.size) {
      case 'small': return 'w-32 h-40';
      case 'medium': return 'w-40 h-52';
      case 'large': return 'w-48 h-64';
    }
  };

  return (
    <div className="h-full bg-[#1a120b] flex flex-col items-center justify-center p-8 overflow-hidden">
      <div className="mb-16 text-center">
        <div className="inline-block px-4 py-1 rounded-full border border-[#c5a059] text-[#c5a059] text-[10px] uppercase tracking-widest mb-4">Preparation in progress</div>
        <h2 className="text-3xl font-bold text-[#f5ebe0] mb-2">جاري التحضير...</h2>
        <p className="text-[#a1887f]">نحن نعتني بأدق التفاصيل لمشروبك</p>
      </div>

      <div className="relative flex flex-col items-center">
        {/* المصب */}
        <div className="w-14 h-14 bg-[#2D1E17] rounded-xl relative z-20 border border-[#3e2723] flex items-center justify-center">
          <div className="w-4 h-4 bg-[#1a120b] rounded-full border border-[#3e2723]"></div>
          
          {/* تيار المشروب الساقط */}
          <div 
            className="absolute top-10 left-1/2 -translate-x-1/2 w-3 bg-opacity-90 z-10"
            style={{ 
              backgroundColor: order.drink.color,
              height: '300px', 
              animation: 'stream-flow 0.5s infinite linear',
              boxShadow: `0 0 15px ${order.drink.color}`
            }}
          ></div>
        </div>

        {/* الكوب المختار حجمه */}
        <div className={`relative mt-24 border-x-4 border-b-4 border-[#3e2723] rounded-b-[3rem] overflow-hidden shadow-[inset_0_0_30px_rgba(0,0,0,0.5)] bg-[#2D1E17] flex flex-col justify-end ${getCupSize()}`}>
          {/* المشروب يملأ الكوب */}
          <div 
            className="w-full liquid-pour relative"
            style={{ backgroundColor: order.drink.color }}
          >
             <div className="absolute top-0 left-0 w-full h-full opacity-20 bg-[radial-gradient(circle,white_1px,transparent_1px)] bg-[size:10px_10px]"></div>
          </div>
          
          {/* الكريمة تظهر فوق المشروب */}
          {order.hasCream && (
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-1/4 z-10 cream-top flex justify-center">
               <div className="w-[90%] h-14 bg-[#fdf5e6] rounded-full shadow-2xl -mt-6 border-b-4 border-[#ede4d3]"></div>
            </div>
          )}
        </div>
      </div>

      <style>{`
        @keyframes stream-flow {
          0% { transform: translateX(-50%) scaleX(0.8); opacity: 0.9; }
          50% { transform: translateX(-50%) scaleX(1.2); opacity: 0.7; }
          100% { transform: translateX(-50%) scaleX(0.8); opacity: 0.9; }
        }
      `}</style>

      <div className="mt-24 w-4/5 bg-[#2D1E17] rounded-full h-1 overflow-hidden border border-[#3e2723]">
        <div className="bg-[#c5a059] h-full shadow-[0_0_10px_#c5a059]" style={{ width: '100%', animation: 'fill-progress 6s linear forwards' }}></div>
      </div>
      <style>{`
        @keyframes fill-progress {
          from { width: 0%; }
          to { width: 100%; }
        }
      `}</style>
    </div>
  );
};

export default PreparationScreen;
