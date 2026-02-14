import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Gift, RefreshCw } from 'lucide-react';
import { useSwiper } from 'swiper/react';

const CardSection: React.FC = () => {
  const swiper = useSwiper();
  
  // 记录每张卡片的翻转状态
  const [flipped, setFlipped] = useState<boolean[]>([false, false, false]);

  const cards = [
    { id: 0, text: "天天开心" },
    { id: 1, text: "烦恼少一点" },
    { id: 2, text: "快乐多一点" },
  ];

  const handleCardClick = (index: number) => {
    const newFlipped = [...flipped];
    newFlipped[index] = !newFlipped[index];
    setFlipped(newFlipped);
  };

  const handleReplay = () => {
    if (swiper) {
      swiper.slideTo(0);
    }
  };

  return (
    <div className="relative w-full h-full bg-pink-50 flex flex-col items-center justify-center py-10">
      <h2 className="text-2xl text-pink-600 font-light mb-8 tracking-widest">
        送给你的小小心愿
      </h2>

      <div className="flex flex-col gap-6 w-full max-w-xs px-6">
        {cards.map((card, index) => (
          <div 
            key={card.id} 
            className="relative w-full h-24 cursor-pointer perspective-1000"
            onClick={() => handleCardClick(index)}
          >
            <motion.div
              className="relative w-full h-full transition-all duration-500 preserve-3d"
              animate={{ rotateX: flipped[index] ? 180 : 0 }}
              transition={{ duration: 0.6, type: "spring", stiffness: 260, damping: 20 }}
              style={{ transformStyle: "preserve-3d" }}
            >
              {/* 正面 */}
              <div 
                className="absolute inset-0 w-full h-full bg-gradient-to-r from-pink-400 to-rose-400 rounded-xl shadow-lg flex items-center justify-between px-6 backface-hidden"
                style={{ backfaceVisibility: "hidden" }}
              >
                <span className="text-white font-medium tracking-wide">点我开启</span>
                <Gift className="text-white" size={28} />
              </div>

              {/* 背面 */}
              <div 
                className="absolute inset-0 w-full h-full bg-white rounded-xl shadow-lg border-2 border-pink-100 flex items-center justify-center backface-hidden"
                style={{ 
                  backfaceVisibility: "hidden", 
                  transform: "rotateX(180deg)" 
                }}
              >
                <span className="text-xl text-pink-600 font-serif font-bold">
                  {card.text}
                </span>
              </div>
            </motion.div>
          </div>
        ))}
      </div>

      {/* 底部重播按钮 */}
      <div className="absolute bottom-8 flex flex-col items-center">
        <button 
          onClick={handleReplay}
          className="p-3 bg-white rounded-full shadow-md text-pink-400 hover:text-pink-600 transition-colors"
        >
          <RefreshCw size={20} />
        </button>
        <span className="text-xs text-pink-300 mt-2 font-light">再看一次</span>
      </div>
    </div>
  );
};

export default CardSection;
