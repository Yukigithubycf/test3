import React, { createContext, useContext, useState, useRef, useEffect } from 'react';
import { Music } from 'lucide-react';
import { motion } from 'framer-motion';

// 创建 Context 以便其他组件（如 IntroSection）可以控制音乐播放
interface MusicContextType {
  playMusic: () => void;
  isPlaying: boolean;
}

const MusicContext = createContext<MusicContextType>({
  playMusic: () => {},
  isPlaying: false,
});

export const useMusic = () => useContext(MusicContext);

export const MusicProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isPlaying, setIsPlaying] = useState(false); // 默认不播放，等待点击
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    audioRef.current = new Audio('/assets/bgm.mp3');
    audioRef.current.loop = true;

    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }
    };
  }, []);

  const playMusic = () => {
    if (audioRef.current) {
      audioRef.current.play().then(() => {
        setIsPlaying(true);
      }).catch((error) => {
        console.error("Play failed:", error);
      });
    }
  };

  const togglePlay = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  return (
    <MusicContext.Provider value={{ playMusic, isPlaying }}>
      {children}
      {/* 悬浮音乐按钮 */}
      <motion.button
        className={`fixed top-4 right-4 z-40 p-3 rounded-full border border-white/20 backdrop-blur-md shadow-lg transition-all duration-300 ${
          isPlaying ? 'bg-pink-500/80 text-white' : 'bg-black/40 text-white/70'
        }`}
        onClick={togglePlay}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
      >
        <motion.div
          animate={isPlaying ? { rotate: 360 } : { rotate: 0 }}
          transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
        >
          <Music size={24} />
        </motion.div>
      </motion.button>
    </MusicContext.Provider>
  );
};
