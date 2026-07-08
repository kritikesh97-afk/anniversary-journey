import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X, Sparkle } from 'lucide-react';
import { useAppContext } from '../../context/AppContext';
import { gardenSecrets } from '../../data/anniversaryData';

const ORB_POSITIONS = [
  { top: '8%', left: '12%' },
  { top: '18%', left: '68%' },
  { top: '58%', left: '8%' },
  { top: '62%', left: '70%' },
];

export default function Ch6_Garden() {
  const { nextChapter, prevChapter, gardenFound, setGardenFound } = useAppContext();
  const [activeSecret, setActiveSecret] = useState(null);

  const handleOrbClick = (secret) => {
    setGardenFound((prev) => (prev.includes(secret.id) ? prev : [...prev, secret.id]));
    setActiveSecret(secret);
  };

  return (
    <div className="flex flex-col items-center gap-6">
      <h2 className="font-script text-4xl sm:text-5xl text-blush text-center">The Secret Garden</h2>
      <p className="text-white/70 text-sm tracking-wide text-center">
        Unlocked {gardenFound.length} / {gardenSecrets.length} Secret Whispers
      </p>

      <div className="relative w-full max-w-md h-96 glass overflow-hidden">
        {gardenSecrets.map((secret, index) => {
          const isFound = gardenFound.includes(secret.id);
          const position = ORB_POSITIONS[index % ORB_POSITIONS.length];
          return (
            <motion.button
              key={secret.id}
              type="button"
              onClick={() => handleOrbClick(secret)}
              aria-label={`Reveal ${secret.label}`}
              animate={{ y: [0, -15, 0] }}
              transition={{ duration: 3.4 + index * 0.4, repeat: Infinity, ease: 'easeInOut' }}
              style={{ position: 'absolute', top: position.top, left: position.left }}
              className={`w-16 h-16 rounded-full flex items-center justify-center border transition-colors duration-500 ${
                isFound
                  ? 'bg-gradient-to-br from-pink-400/60 to-indigo-400/60 border-blush/60'
                  : 'bg-white/10 border-white/25 hover:border-blush/50'
              }`}
            >
              {isFound ? (
                <Sparkle size={22} className="text-blush" />
              ) : (
                <span className="w-3 h-3 rounded-full bg-white/60 animate-pulseGlow" />
              )}
            </motion.button>
          );
        })}
      </div>

      <AnimatePresence>
        {activeSecret && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm px-6"
            onClick={() => setActiveSecret(null)}
          >
            <motion.div
              initial={{ opacity: 0, scaleY: 0.3, y: -30 }}
              animate={{ opacity: 1, scaleY: 1, y: 0 }}
              exit={{ opacity: 0, scaleY: 0.3, y: -30 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              style={{ transformOrigin: 'top center' }}
              onClick={(event) => event.stopPropagation()}
              className="glass relative w-full max-w-sm px-8 py-10 text-center"
            >
              <button
                type="button"
                onClick={() => setActiveSecret(null)}
                aria-label="Close whisper"
                className="absolute top-4 right-4 text-white/60 hover:text-white"
              >
                <X size={18} />
              </button>
              <h3 className="font-script text-2xl text-blush mb-6">{activeSecret.label}</h3>
              <p className="font-display italic text-white/90 leading-relaxed mb-3">
                {activeSecret.coupletA}
              </p>
              <p className="font-display italic text-pink-200/90 leading-relaxed">
                {activeSecret.coupletB}
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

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
