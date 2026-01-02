
import React, { useState } from 'react';

interface FeedbackScreenProps {
  onFinish: (rating: number, comment: string) => void;
  isSubmitting?: boolean;
}

const FeedbackScreen: React.FC<FeedbackScreenProps> = ({ onFinish, isSubmitting = false }) => {
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState('');

  const emojis = ['😡', '🙁', '😐', '🙂', '😍'];

  return (
    <div className="h-full bg-[#1a120b] flex flex-col items-center justify-center p-8 text-center">
      <div className="mb-10">
        <div className="w-20 h-20 bg-[#2D1E17] border border-[#c5a059] rounded-full flex items-center justify-center mx-auto mb-4">
          <span className="text-4xl">{isSubmitting ? '✉️' : '✨'}</span>
        </div>
        <h2 className="text-2xl font-bold text-[#f5ebe0]">
          {isSubmitting ? 'جاري إرسال رأيك...' : 'مشروبك جاهز تقريباً!'}
        </h2>
        <p className="text-[#a1887f] mt-2">رأيك يصل مباشرة لبريد الإدارة لتحسين خدمتنا</p>
      </div>

      <div className="flex justify-center gap-4 mb-8">
        {emojis.map((emoji, index) => (
          <button
            key={index}
            disabled={isSubmitting}
            onClick={() => setRating(index + 1)}
            className={`text-5xl transform transition-all duration-300 ${
              rating === index + 1 ? 'scale-125 drop-shadow-[0_0_10px_rgba(255,255,255,0.3)]' : 'grayscale opacity-30 scale-100'
            } ${isSubmitting ? 'cursor-not-allowed' : 'active:scale-90'}`}
          >
            {emoji}
          </button>
        ))}
      </div>

      <div className="w-full mb-8">
        <label className="block text-right text-xs text-[#a1887f] mb-2 uppercase tracking-widest px-1">رأيك يهمنا</label>
        <textarea
          value={comment}
          disabled={isSubmitting}
          onChange={(e) => setComment(e.target.value)}
          placeholder="اكتب ملاحظاتك هنا..."
          className="w-full h-32 bg-[#2D1E17] border border-[#3e2723] rounded-2xl p-4 text-[#f5ebe0] text-right focus:outline-none focus:border-[#c5a059] transition-colors resize-none placeholder-[#3e2723] disabled:opacity-50"
        />
      </div>

      <button
        onClick={() => onFinish(rating, comment)}
        disabled={rating === 0 || isSubmitting}
        className={`w-full py-5 rounded-2xl font-bold text-xl shadow-2xl transition-all flex items-center justify-center gap-3 ${
          rating === 0 || isSubmitting
            ? 'bg-[#2D1E17] text-[#3e2723] cursor-not-allowed border border-[#3e2723]' 
            : 'bg-[#c5a059] text-[#1a120b] active:scale-95'
        }`}
      >
        {isSubmitting && (
          <div className="w-5 h-5 border-2 border-[#1a120b] border-t-transparent rounded-full animate-spin"></div>
        )}
        {isSubmitting ? 'جاري الإرسال للإدارة' : 'إرسال وإنهاء الطلب'}
      </button>
    </div>
  );
};

export default FeedbackScreen;
