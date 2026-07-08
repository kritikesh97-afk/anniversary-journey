import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { useAppContext } from '../../context/AppContext';
import { carouselSlides } from '../../data/anniversaryData';

const SLIDE_DURATION_MS = 5000;
const TICK_MS = 40;

export default function Ch3_Carousel() {
  const { nextChapter, prevChapter } = useAppContext();
  const [activeIndex, setActiveIndex] = useState(0);
  const [progress, setProgress] = useState(0);
  const [isHeld, setIsHeld] = useState(false);
  const intervalRef = useRef(null);

  const clearActiveInterval = useCallback(() => {
    if (intervalRef.current) {
      window.clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  }, []);

  const startInterval = useCallback(() => {
    clearActiveInterval();
    intervalRef.current = window.setInterval(() => {
      setProgress((prev) => {
        const nextValue = prev + (TICK_MS / SLIDE_DURATION_MS) * 100;
        if (nextValue >= 100) {
          setActiveIndex((idx) => (idx + 1) % carouselSlides.length);
          return 0;
        }
        return nextValue;
      });
    }, TICK_MS);
  }, [clearActiveInterval]);

  useEffect(() => {
    if (!isHeld) {
      startInterval();
    }
    return () => clearActiveInterval();
  }, [isHeld, startInterval, clearActiveInterval]);

  const handlePointerDown = useCallback(() => {
    setIsHeld(true);
    clearActiveInterval();
  }, [clearActiveInterval]);

  const handlePointerUp = useCallback(() => {
    setIsHeld(false);
  }, []);

  const goToSlide = useCallback((index) => {
    setActiveIndex(index);
    setProgress(0);
  }, []);

  const activeSlide = carouselSlides[activeIndex];

  return (
    <div className="flex flex-col items-center gap-6">
      <h2 className="font-script text-4xl sm:text-5xl text-blush text-center">Our Memory Lane</h2>

      <div
        onPointerDown={handlePointerDown}
        onPointerUp={handlePointerUp}
        onPointerLeave={handlePointerUp}
        onPointerCancel={handlePointerUp}
        className="glass relative w-full max-w-md px-8 py-10 select-none touch-none"
        style={{ touchAction: 'none' }}
      >
        <div className="absolute top-0 left-0 right-0 h-1 rounded-t-[24px] overflow-hidden bg-white/10">
          <div
            className="h-full bg-gradient-to-r from-pink-400 via-purple-400 to-indigo-400"
            style={{ width: `${progress}%`, transition: isHeld ? 'none' : 'width 40ms linear' }}
          />
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeSlide.id}
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -24 }}
            transition={{ duration: 0.4 }}
            className="flex flex-col items-center text-center gap-4 mt-4"
          >
            <span className="text-5xl">{activeSlide.emoji}</span>
            <h3 className="font-sans font-bold text-white text-xl">{activeSlide.title}</h3>
            <p className="font-sans text-white/80 leading-relaxed tracking-wide">
              {activeSlide.text}
            </p>
          </motion.div>
        </AnimatePresence>

        {isHeld && (
          <span className="absolute bottom-3 right-4 text-[11px] text-white/50 tracking-wide uppercase">
            Paused
          </span>
        )}
      </div>

      <div className="flex items-center gap-2">
        {carouselSlides.map((slide, index) => (
          <button
            key={slide.id}
            type="button"
            aria-label={`Go to memory ${index + 1}`}
            onClick={() => goToSlide(index)}
            className={`rounded-full transition-all duration-300 ${
              index === activeIndex ? 'w-6 h-2 bg-blush' : 'w-2 h-2 bg-white/30'
            }`}
          />
        ))}
      </div>

      <div className="flex items-center justify-between w-full max-w-md mt-2">
        <button
          type="button"
          onClick={prevChapter}
          className="glass px-5 py-3 rounded-full text-white/80 hover:scale-105 active:scale-95 transition-transform duration-300"
        >
          Back
        </button>
        <button
          type="button"
          onClick={nextChapter}
          className="cta-gradient px-6 py-3 rounded-full font-semibold hover:scale-105 active:scale-95 transition-transform duration-300"
        >
          Next
        </button>
      </div>
    </div>
  );
}
