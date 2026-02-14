import React from 'react';
import { motion } from 'framer-motion';
import { Heart, Play } from 'lucide-react';
import { useSwiper } from 'swiper/react';
import { useMusic } from './MusicPlayer';

const IntroSection: React.FC = () => {
  const swiper = useSwiper();
  const { playMusic } = useMusic();

  const handleStart = () => {
    playMusic(); // 播放音乐
    swiper.slideNext(); // 滑动到下一页
  };

  return (
    <div className="h-full w-full flex flex-col items-center justify-center bg-pink-50 text-pink-600 relative overflow-hidden">
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ duration: 0.5 }}
        className="mb-8"
      >
        <Heart className="w-20 h-20 text-red-500 fill-red-500 animate-pulse" />
      </motion.div>
      
      <motion.h1 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3, duration: 1 }}
        className="text-4xl font-bold text-center px-4 mb-12"
      >
        Happy Valentine's Day
      </motion.h1>
      
      {/* 点击开始按钮 */}
      <motion.button 
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        transition={{ delay: 1, duration: 0.5 }}
        onClick={handleStart}
        className="mt-8 px-8 py-3 bg-pink-500 text-white rounded-full shadow-lg flex items-center gap-2 text-lg font-medium tracking-wide hover:bg-pink-600 transition-colors z-10"
      >
        <Play size={20} fill="currentColor" />
        Click to Start
      </motion.button>
    </div>
  );
};

export default IntroSection;
