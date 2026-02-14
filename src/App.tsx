import React, { useEffect } from 'react';
import { Swiper, SwiperSlide, useSwiper, useSwiperSlide } from 'swiper/react';
import { Mousewheel, Pagination } from 'swiper/modules';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/pagination';

// Import Components
import IntroSection from './components/IntroSection';
import MeteorSection from './components/MeteorSection';
import FireworkSection from './components/FireworkSection';
import LoveSection from './components/LoveSection';
import CardSection from './components/CardSection';
import { MusicProvider } from './components/MusicPlayer';

// 辅助组件：处理自动跳转
const AutoNextSlide: React.FC<{ children: React.ReactNode; delay: number }> = ({ children, delay }) => {
  const swiper = useSwiper();
  const slide = useSwiperSlide();

  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (slide.isActive) {
      timer = setTimeout(() => {
        if (swiper && !swiper.destroyed) {
          swiper.slideNext();
        }
      }, delay);
    }
    return () => clearTimeout(timer);
  }, [slide.isActive, swiper, delay]);

  return <>{children}</>;
};

const App: React.FC = () => {
  return (
    <MusicProvider>
      <div className="h-full w-full bg-black relative">
        <Swiper
          direction={'vertical'}
          slidesPerView={1}
          spaceBetween={0}
          mousewheel={true}
          pagination={{
            clickable: true,
          }}
          speed={1000}
          modules={[Mousewheel, Pagination]}
          className="h-full w-full"
        >
          {/* Slide 1: Intro */}
          <SwiperSlide>
            <IntroSection />
          </SwiperSlide>

          {/* Slide 2: Meteor */}
          <SwiperSlide>
             <AutoNextSlide delay={8000}>
               <MeteorSection />
             </AutoNextSlide>
          </SwiperSlide>

          {/* Slide 3: Firework */}
          <SwiperSlide>
            {({ isActive }) => (
              <AutoNextSlide delay={8000}>
                <FireworkSection isActive={isActive} />
              </AutoNextSlide>
            )}
          </SwiperSlide>

          {/* Slide 4: Love */}
          <SwiperSlide>
             <AutoNextSlide delay={8000}>
               <LoveSection />
             </AutoNextSlide>
          </SwiperSlide>

          {/* Slide 5: Card */}
          <SwiperSlide>
            <CardSection />
          </SwiperSlide>
        </Swiper>
      </div>
    </MusicProvider>
  );
};

export default App;
