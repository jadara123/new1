
import React, { useState } from 'react';
import { Beverage, DrinkSize } from './types';
import { SIZE_MODIFIERS, CREAM_PRICE } from './constants';

interface CustomizeScreenProps {
  drink: Beverage;
  onBack: () => void;
  onConfirm: (size: DrinkSize, hasCream: boolean) => void;
}

const CustomizeScreen: React.FC<CustomizeScreenProps> = ({ drink, onBack, onConfirm }) => {
  const [size, setSize] = useState<DrinkSize>('medium');
  const [hasCream, setHasCream] = useState(false);

  const sizes: { id: DrinkSize; label: string; iconSize: string }[] = [
    { id: 'small', label: 'صغير', iconSize: 'text-xl' },
    { id: 'medium', label: 'وسط', iconSize: 'text-3xl' },
    { id: 'large', label: 'كبير', iconSize: 'text-5xl' },
  ];

  return (
    <div className="p-6 bg-[#1a120b]">
      <button onClick={onBack} className="text-[#c5a059] text-sm mb-6 flex items-center gap-1">
        <span>←</span> العودة للقائمة
      </button>
      
      <div className="flex flex-col items-center mb-8">
        <div className="w-28 h-28 bg-[#2D1E17] rounded-3xl flex items-center justify-center mb-3 border border-[#3e2723]">
          <span className="text-6xl">{drink.image}</span>
        </div>
        <h2 className="text-xl font-bold text-[#f5ebe0]">{drink.name}</h2>
      </div>

      <div className="mb-8">
        <h3 className="font-bold mb-4 text-[#a1887f] text-[10px] uppercase tracking-widest">اختر الحجم:</h3>
        <div className="grid grid-cols-3 gap-3">
          {sizes.map((s) => (
            <button
              key={s.id}
              onClick={() => setSize(s.id)}
              className={`border-2 rounded-2xl p-3 flex flex-col items-center justify-center transition-all ${
                size === s.id 
                  ? 'border-[#c5a059] bg-[#2D1E17] text-[#c5a059]' 
                  : 'border-[#3e2723] text-[#a1887f]'
              }`}
            >
              <span className={`${s.iconSize} mb-1`}>🥤</span>
              <span className="font-bold text-sm">{s.label}</span>
              <span className="text-[9px] mt-1 opacity-60">+{SIZE_MODIFIERS[s.id].toFixed(2)}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="mb-10">
        <h3 className="font-bold mb-4 text-[#a1887f] text-[10px] uppercase tracking-widest">إضافات:</h3>
        <button
          onClick={() => setHasCream(!hasCream)}
          className={`w-full flex justify-between items-center p-4 border-2 rounded-2xl transition-all ${
            hasCream 
              ? 'border-[#c5a059] bg-[#2D1E17]' 
              : 'border-[#3e2723] bg-transparent'
          }`}
        >
          <div className="flex items-center">
            <span className="text-xl mr-3">☁️</span>
            <span className={`font-bold mr-4 ${hasCream ? 'text-[#f5ebe0]' : 'text-[#a1887f]'}`}>كريمة مخفوقة</span>
          </div>
          <span className="font-bold text-[#c5a059]">+{CREAM_PRICE.toFixed(2)}</span>
        </button>
      </div>

      <button
        onClick={() => onConfirm(size, hasCream)}
        className="w-full bg-[#c5a059] text-[#1a120b] font-black py-4 rounded-xl shadow-xl active:scale-95 transition-all text-lg"
      >
        تأكيد واختيار الدفع
      </button>
    </div>
  );
};

export default CustomizeScreen;
