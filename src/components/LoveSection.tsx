import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Heart } from 'lucide-react';

const LoveSection: React.FC = () => {
  const [particles, setParticles] = useState<{ id: number; left: string; delay: number; duration: number }[]>([]);

  useEffect(() => {
    // 生成15-20个随机小爱心/光点
    const count = 20;
    const newParticles = Array.from({ length: count }).map((_, i) => ({
      id: i,
      left: `${Math.random() * 100}%`,
      delay: Math.random() * 5,
      duration: 3 + Math.random() * 4,
    }));
    setParticles(newParticles);
  }, []);

  return (
    <div className="relative w-full h-full overflow-hidden bg-gradient-to-b from-pink-500 via-red-400 to-pink-900 flex flex-col items-center justify-center">
      
      {/* 3. 氛围粒子 (向上飘浮) */}
      {particles.map((p) => (
        <motion.div
          key={p.id}
          className="absolute bottom-0 text-white/40 pointer-events-none"
          style={{ left: p.left }}
          animate={{
            y: [0, -800], // 向上飘动
            opacity: [0, 0.6, 0], // 淡入淡出
            x: [0, Math.sin(p.id) * 50] // 增加一点左右摆动
          }}
          transition={{
            duration: p.duration,
            repeat: Infinity,
            delay: p.delay,
            ease: "easeOut"
          }}
        >
          <Heart size={16} fill="currentColor" />
        </motion.div>
      ))}

      {/* 2. 核心元素：巨大心跳 */}
      <div className="relative z-10">
        <motion.div
          animate={{ scale: [1, 1.3, 1] }}
          transition={{
            duration: 0.8, // 心跳速度稍快
            repeat: Infinity,
            ease: "easeInOut",
            repeatType: "loop"
          }}
          className="relative flex items-center justify-center"
        >
          {/* 发光层 */}
          <div className="absolute inset-0 bg-white/30 blur-xl rounded-full scale-110 animate-pulse" />
          
          <Heart 
            size={120} 
            weight="fill" // Lucide 的 fill 属性不生效，需要用 fill 属性
            fill="white"
            className="text-white drop-shadow-[0_0_20px_rgba(255,255,255,0.8)]"
          />
        </motion.div>
      </div>

      {/* 4. 文字点缀 - 已移除 */}
      {/* <motion.p
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5, duration: 1 }}
        className="relative z-10 mt-12 text-white/90 text-xl font-serif italic tracking-wider font-light drop-shadow-md"
        style={{ fontFamily: '"Playfair Display", serif' }}
      >
        My Heart Beats for You
      </motion.p> */}
    </div>
  );
};

export default LoveSection;
