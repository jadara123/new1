
import React from 'react';
import { OrderItem, PaymentMethod } from './types';

interface CheckoutScreenProps {
  order: OrderItem;
  paymentMethod: PaymentMethod;
  onMethodChange: (method: PaymentMethod) => void;
  onConfirm: () => void;
  onBack: () => void;
}

const CheckoutScreen: React.FC<CheckoutScreenProps> = ({ 
  order, paymentMethod, onMethodChange, onConfirm, onBack 
}) => {
  return (
    <div className="p-6 bg-[#1a120b]">
      <button onClick={onBack} className="text-[#c5a059] text-sm mb-6">← العودة للتعديل</button>
      
      <div className="bg-[#2D1E17] rounded-3xl p-5 shadow-xl mb-6 border border-[#3e2723]">
        <h3 className="text-[#a1887f] text-[10px] uppercase tracking-widest mb-3 border-b border-[#3e2723] pb-2">تفاصيل الفاتورة</h3>
        <div className="flex justify-between items-center mb-2">
          <span className="font-bold text-[#f5ebe0] text-sm">{order.drink.name}</span>
          <span className="text-[#f5ebe0] text-sm">{order.drink.price.toFixed(2)} د.أ</span>
        </div>
        {order.hasCream && (
          <div className="flex justify-between items-center text-xs text-[#a1887f] mb-2">
            <span>كريمة مخفوقة</span>
            <span>0.50 د.أ</span>
          </div>
        )}
        <div className="flex justify-between items-center text-xs text-[#a1887f] mb-4">
          <span>ترقية الحجم ({order.size})</span>
          <span>{(order.totalPrice - order.drink.price - (order.hasCream ? 0.50 : 0)).toFixed(2)} د.أ</span>
        </div>
        <div className="border-t border-[#3e2723] pt-3 flex justify-between items-center text-xl font-bold text-[#c5a059]">
          <span>الإجمالي</span>
          <span>{order.totalPrice.toFixed(2)} د.أ</span>
        </div>
      </div>

      <div className="mb-10">
        <h3 className="font-bold mb-4 text-[#a1887f] text-[10px] uppercase tracking-widest">طريقة الدفع:</h3>
        <div className="grid grid-cols-2 gap-3">
          <button
            onClick={() => onMethodChange(PaymentMethod.VISA)}
            className={`flex flex-col items-center justify-center p-5 border-2 rounded-2xl transition-all ${
              paymentMethod === PaymentMethod.VISA 
                ? 'border-[#c5a059] bg-[#2D1E17] text-[#c5a059]' 
                : 'border-[#3e2723] text-[#a1887f]'
            }`}
          >
            <span className="text-3xl mb-2">💳</span>
            <span className="font-bold text-xs uppercase">Visa / Card</span>
          </button>
          <button
            onClick={() => onMethodChange(PaymentMethod.CASH)}
            className={`flex flex-col items-center justify-center p-5 border-2 rounded-2xl transition-all ${
              paymentMethod === PaymentMethod.CASH 
                ? 'border-[#c5a059] bg-[#2D1E17] text-[#c5a059]' 
                : 'border-[#3e2723] text-[#a1887f]'
            }`}
          >
            <span className="text-3xl mb-2">💵</span>
            <span className="font-bold text-xs uppercase">Cash</span>
          </button>
        </div>
      </div>

      <button
        onClick={onConfirm}
        className="w-full bg-[#c5a059] text-[#1a120b] font-black py-5 rounded-2xl shadow-2xl active:scale-95 transition-all text-xl"
      >
        ادفع واستلم {order.totalPrice.toFixed(2)} د.أ
      </button>
    </div>
  );
};

export default CheckoutScreen;
