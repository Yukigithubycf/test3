import React, { useEffect, useRef } from 'react';
import confetti from 'canvas-confetti';
import { motion } from 'framer-motion';

interface FireworkSectionProps {
  isActive: boolean;
}

const FireworkSection: React.FC<FireworkSectionProps> = ({ isActive }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (isActive && canvasRef.current) {
      const myConfetti = confetti.create(canvasRef.current, {
        resize: true,
        useWorker: true,
      });

      // 持续时间：15秒，或者只要 isActive 为 true 就一直放？
      // 为了性能和效果，我们设定一个较长的持续时间，模拟庆典
      const duration = 15 * 1000;
      const animationEnd = Date.now() + duration;
      const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 0 };

      const randomInRange = (min: number, max: number) => {
        return Math.random() * (max - min) + min;
      };

      const interval: any = setInterval(function() {
        const timeLeft = animationEnd - Date.now();

        if (timeLeft <= 0 || !isActive) {
          return clearInterval(interval);
        }

        const particleCount = 50 * (timeLeft / duration);
        
        // 浪漫配色：粉色、金色、红色
        const colors = ['#ff0000', '#ff69b4', '#ffd700'];

        // 从底部两个点发射
        myConfetti({
          ...defaults,
          particleCount,
          origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 },
          colors
        });
        myConfetti({
          ...defaults,
          particleCount,
          origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 },
          colors
        });
      }, 250);

      return () => {
        clearInterval(interval);
        myConfetti.reset();
      };
    }
  }, [isActive]);

  return (
    <div className="relative w-full h-full overflow-hidden bg-black flex items-center justify-center">
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full pointer-events-none z-10"
      />
      
      {/* 浪漫文字 */}
      <motion.div
        className="z-20 text-center px-4"
        initial={{ opacity: 0, scale: 0.5 }}
        animate={isActive ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.5 }}
        transition={{ duration: 1.5, type: "spring", bounce: 0.5 }}
      >
        <h1 
          className="text-4xl md:text-6xl font-serif text-transparent bg-clip-text bg-gradient-to-r from-pink-300 via-red-300 to-yellow-200 drop-shadow-[0_0_15px_rgba(255,105,180,0.8)]"
          style={{ fontFamily: '"Playfair Display", serif' }} // 确保使用了衬线体，如果没有引入字体，serif 会回退到系统默认
        >
          Happy<br />Valentine's Day
        </h1>
        <motion.p 
          className="mt-4 text-pink-100/80 text-lg font-light tracking-widest"
          initial={{ opacity: 0, y: 20 }}
          animate={isActive ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ delay: 1, duration: 1 }}
        >
          愿我们岁岁年年，共看繁花似锦
        </motion.p>
      </motion.div>
      
      {/* 背景微光 */}
      <div className="absolute inset-0 bg-gradient-to-t from-red-900/20 to-transparent pointer-events-none" />
    </div>
  );
};

export default FireworkSection;
