import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import coupleSilhouette from '../assets/couple-silhouette.png';

const MeteorSection: React.FC = () => {
  // 生成随机星星数据
  const [stars, setStars] = useState<{ id: number; top: string; left: string; delay: number }[]>([]);

  useEffect(() => {
    const starCount = 50;
    const newStars = Array.from({ length: starCount }).map((_, i) => ({
      id: i,
      top: `${Math.random() * 60}%`, // 星星主要分布在上方
      left: `${Math.random() * 100}%`,
      delay: Math.random() * 3,
    }));
    setStars(newStars);
  }, []);

  return (
    <div className="relative w-full h-full overflow-hidden bg-gradient-to-b from-[#0f172a] to-[#2e1065]">
      {/* 2. 星空背景 */}
      {stars.map((star) => (
        <motion.div
          key={star.id}
          className="absolute w-0.5 h-0.5 bg-white rounded-full opacity-70"
          style={{ top: star.top, left: star.left }}
          animate={{ opacity: [0.2, 1, 0.2] }}
          transition={{
            duration: 2 + Math.random() * 2,
            repeat: Infinity,
            delay: star.delay,
            ease: "easeInOut"
          }}
        />
      ))}

      {/* 3. 流星划过 (使用 CSS 动画辅助 Tailwind) */}
      <div className="absolute inset-0 pointer-events-none">
        {[...Array(4)].map((_, i) => (
          <div
            key={i}
            className="absolute top-0 right-0 w-[2px] h-[100px] bg-gradient-to-b from-white to-transparent opacity-0 rotate-[225deg] origin-top-left shadow-[0_0_10px_2px_rgba(255,255,255,0.3)]"
            style={{
              top: `${Math.random() * 30}%`,
              right: `${Math.random() * 30}%`,
              animation: `meteor 3s linear infinite`,
              animationDelay: `${Math.random() * 5}s`
            }}
          />
        ))}
      </div>
      
      {/* 添加流星的关键帧样式 */}
      <style>{`
        @keyframes meteor {
          0% { transform: translate(0, 0) rotate(225deg); opacity: 0; }
          10% { opacity: 1; }
          20% { transform: translate(-300px, 300px) rotate(225deg); opacity: 0; }
          100% { transform: translate(-300px, 300px) rotate(225deg); opacity: 0; }
        }
      `}</style>

      {/* 5. 唯美文案 */}
      <div className="absolute top-[20%] left-0 w-full flex flex-col items-center justify-center z-10 px-8 text-center">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.5, delay: 0.5 }}
          className="text-white text-lg md:text-xl font-light tracking-[0.2em] leading-relaxed drop-shadow-lg"
        >
          陪你看过流星的人<br />
          会像星光一样<br />
          永远留在生命里
        </motion.p>
      </div>

      {/* 4. 情侣剪影 */}
      <div className="absolute bottom-0 left-0 w-full flex justify-center z-10">
        <motion.img
          src={coupleSilhouette}
          alt="Couple Silhouette"
          className="w-[80%] object-contain max-h-[40vh] opacity-90"
          animate={{ scale: [1.0, 1.02, 1.0] }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
      </div>
    </div>
  );
};

export default MeteorSection;
