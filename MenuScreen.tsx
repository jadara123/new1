
import React from 'react';
import { Beverage } from './types';

interface MenuScreenProps {
  items: Beverage[];
  onSelect: (drink: Beverage) => void;
}

const MenuScreen: React.FC<MenuScreenProps> = ({ items, onSelect }) => {
  return (
    <div className="p-4 grid grid-cols-2 gap-4 bg-[#1a120b]">
      {items.map((item) => (
        <button
          key={item.id}
          onClick={() => onSelect(item)}
          className="bg-[#2D1E17] rounded-2xl shadow-xl border border-[#3e2723] p-5 flex flex-col items-center transform active:scale-95 transition-all hover:border-[#c5a059] group"
        >
          <div className="text-5xl mb-4 bg-[#1a120b] w-24 h-24 flex items-center justify-center rounded-2xl border border-[#3e2723] group-hover:border-[#c5a059] transition-colors">
            {item.image}
          </div>
          <h3 className="font-bold text-[#f5ebe0] text-center mb-1 group-hover:text-[#c5a059] transition-colors">{item.name}</h3>
          <p className="text-[#c5a059] font-bold">{item.price.toFixed(2)} د.أ</p>
        </button>
      ))}
    </div>
  );
};

export default MenuScreen;
