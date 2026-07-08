import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { useAppContext } from '../../context/AppContext';
import { mirrorContent } from '../../data/anniversaryData';

export default function Ch5_Mirror() {
  const { nextChapter, prevChapter } = useAppContext();
  const [revealed, setRevealed] = useState(false);
  const [rippleKey, setRippleKey] = useState(0);
  const [imageFailed, setImageFailed] = useState(false);

  const handleReveal = () => {
    setRippleKey((prev) => prev + 1);
    setRevealed(true);
  };

  const showImage = revealed && !imageFailed;

  return (
    <div className="flex flex-col items-center gap-8">
      <h2 className="font-script text-4xl sm:text-5xl text-blush text-center">The Magic Mirror</h2>

      <button
        type="button"
        onClick={handleReveal}
        aria-label="Reveal the mirror's secret"
        className="relative w-64 h-80 flex items-center justify-center focus:outline-none"
      >
        <div className="absolute inset-0 rounded-[50%] bg-gradient-to-b from-white/15 to-white/5 border border-white/25 shadow-[0_0_60px_rgba(251,207,232,0.25)]" />

        <div className="absolute inset-3 rounded-[50%] overflow-hidden">
          <AnimatePresence mode="wait">
            {showImage ? (
              <motion.img
                key="mirror-photo"
                src={mirrorContent.revealImage}
                alt="The most special one"
                onError={() => setImageFailed(true)}
                initial={{ opacity: 0, scale: 1.1 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
                className="w-full h-full object-cover"
              />
            ) : (
              <motion.div
                key="mirror-dark"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="w-full h-full bg-black/30 backdrop-blur-sm"
              />
            )}
          </AnimatePresence>

          {showImage && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.7 }}
              className="absolute inset-x-0 bottom-0 px-4 pt-8 pb-4 bg-gradient-to-t from-black/70 to-transparent"
            >
              <p className="font-script text-xl sm:text-2xl text-blush leading-snug text-center">
                {mirrorContent.reveal}
              </p>
            </motion.div>
          )}
        </div>

        <AnimatePresence>
          {revealed && (
            <motion.span
              key={rippleKey}
              initial={{ scale: 0.6, opacity: 0.9 }}
              animate={{ scale: 2.2, opacity: 0 }}
              transition={{ duration: 1.1, ease: 'easeOut' }}
              className="absolute inset-3 rounded-[50%] border border-blush/60"
            />
          )}
        </AnimatePresence>

        {!showImage && (
          <div className="relative px-6 text-center z-10">
            <AnimatePresence mode="wait">
              {!revealed ? (
                <motion.p
                  key="prompt"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.4 }}
                  className="font-display italic text-white/85 text-sm sm:text-base leading-relaxed"
                >
                  {mirrorContent.prompt}
                </motion.p>
              ) : (
                <motion.p
                  key="reveal"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.3 }}
                  className="font-script text-2xl sm:text-3xl text-blush leading-snug"
                >
                  {mirrorContent.reveal}
                </motion.p>
              )}
            </AnimatePresence>
          </div>
        )}
      </button>

      <div className="flex items-center justify-between w-full max-w-md">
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
