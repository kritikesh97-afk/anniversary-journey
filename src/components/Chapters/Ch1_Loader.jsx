import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import { useAppContext } from '../../context/AppContext';
import { loaderMessages, welcomeContent } from '../../data/anniversaryData';

export default function Ch1_Loader() {
  const { nextChapter } = useAppContext();
  const [phase, setPhase] = useState('loading');
  const [percent, setPercent] = useState(0);
  const [messageIndex, setMessageIndex] = useState(0);

  useEffect(() => {
    if (phase !== 'loading') return undefined;

    const progressTimer = window.setInterval(() => {
      setPercent((prev) => {
        if (prev >= 100) {
          window.clearInterval(progressTimer);
          return 100;
        }
        const increment = 3 + Math.floor(Math.random() * 9);
        return Math.min(prev + increment, 100);
      });
    }, 220);

    return () => window.clearInterval(progressTimer);
  }, [phase]);

  useEffect(() => {
    if (phase !== 'loading') return undefined;
    const messageTimer = window.setInterval(() => {
      setMessageIndex((prev) => Math.min(prev + 1, loaderMessages.length - 1));
    }, 700);
    return () => window.clearInterval(messageTimer);
  }, [phase]);

  useEffect(() => {
    if (percent >= 100) {
      const handoff = window.setTimeout(() => setPhase('landing'), 650);
      return () => window.clearTimeout(handoff);
    }
    return undefined;
  }, [percent]);

  return (
    <div className="relative w-full min-h-screen flex items-center justify-center px-6 overflow-hidden">
      <AnimatePresence mode="wait">
        {phase === 'loading' ? (
          <motion.div
            key="loading"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            className="flex flex-col items-center text-center gap-8"
          >
            <div className="relative flex items-center justify-center w-40 h-40 sm:w-48 sm:h-48">
              <div className="absolute inset-0 rounded-full bg-gradient-to-br from-pink-400/30 via-purple-400/20 to-indigo-400/30 animate-pulseGlow" />
              <div className="absolute inset-3 rounded-full border border-white/20 glass" />
              <span className="relative font-display italic text-3xl sm:text-4xl text-blush">
                {percent}%
              </span>
            </div>
            <p className="font-sans text-white/80 tracking-wide text-sm sm:text-base min-h-[1.5rem]">
              {loaderMessages[messageIndex]}
            </p>
          </motion.div>
        ) : (
          <motion.div
            key="landing"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="glass w-full max-w-xl px-8 py-12 sm:py-16 flex flex-col items-center text-center gap-6"
          >
            <span className="inline-flex items-center gap-2 text-blush/90 text-xs sm:text-sm tracking-[0.2em] uppercase">
              <Sparkles size={14} />
              {welcomeContent.eyebrow}
            </span>
            <h1 className="font-script text-5xl sm:text-6xl text-white leading-tight">
              {welcomeContent.title}
            </h1>
            <p className="font-sans text-white/80 leading-relaxed tracking-wide max-w-md">
              {welcomeContent.subtitle}
            </p>
            <button
              type="button"
              onClick={nextChapter}
              className="cta-gradient mt-4 px-8 py-4 rounded-full font-sans font-semibold text-white text-base sm:text-lg shadow-lg hover:scale-105 active:scale-95 transition-transform duration-300"
            >
              {welcomeContent.cta}
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
