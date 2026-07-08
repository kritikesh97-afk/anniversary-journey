import { useCallback, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Send, Flame } from 'lucide-react';
import { useAppContext } from '../../context/AppContext';
import { wishesContent } from '../../data/anniversaryData';

let wishUid = 0;

function LanternVisual() {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <span className="flex items-center justify-center w-9 h-9 rounded-full cta-gradient shadow-lg">
        <Flame size={16} className="text-yellow-100" />
      </span>
    );
  }

  return (
    <motion.img
      src={wishesContent.lanternImage}
      alt="Rising lantern"
      onError={() => setFailed(true)}
      animate={{ rotate: [-6, 6, -6] }}
      transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
      className="w-12 h-14 object-contain drop-shadow-[0_0_12px_rgba(251,191,36,0.55)]"
    />
  );
}

export default function Ch7_Wishes() {
  const { nextChapter, prevChapter } = useAppContext();
  const [draft, setDraft] = useState('');
  const [lanterns, setLanterns] = useState([]);

  const handleSubmit = useCallback(
    (event) => {
      event.preventDefault();
      const text = draft.trim();
      if (!text) return;

      wishUid += 1;
      const lantern = {
        id: `wish-${wishUid}-${Date.now()}`,
        text,
        left: 10 + Math.random() * 75,
      };

      setLanterns((prev) => [...prev, lantern]);
      setDraft('');

      window.setTimeout(() => {
        setLanterns((prev) => prev.filter((item) => item.id !== lantern.id));
      }, 4600);
    },
    [draft]
  );

  return (
    <div className="flex flex-col items-center gap-6">
      <h2 className="font-script text-4xl sm:text-5xl text-blush text-center">
        {wishesContent.heading}
      </h2>

      <div className="relative w-full max-w-md h-96 glass overflow-hidden bg-gradient-to-b from-[#0d0616] to-[#1e112a]">
        <div className="absolute inset-0 opacity-70" aria-hidden="true">
          {Array.from({ length: 18 }).map((_, index) => (
            <span
              key={`star-${index}`}
              className="absolute rounded-full bg-white/70"
              style={{
                width: `${1 + (index % 3)}px`,
                height: `${1 + (index % 3)}px`,
                top: `${(index * 37) % 90}%`,
                left: `${(index * 53) % 95}%`,
                opacity: 0.4 + ((index % 5) / 10),
              }}
            />
          ))}
        </div>

        <AnimatePresence>
          {lanterns.map((lantern) => (
            <motion.div
              key={lantern.id}
              initial={{ y: 0, opacity: 1, scale: 1 }}
              animate={{ y: '-120vh', opacity: 0, scale: 0.4 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 4.4, ease: 'easeIn' }}
              style={{ position: 'absolute', bottom: 8, left: `${lantern.left}%` }}
              className="flex flex-col items-center gap-1 max-w-[160px]"
            >
              <LanternVisual />
              <span className="text-[11px] text-center text-white/90 font-sans leading-snug px-2 py-1 rounded-lg bg-black/30 backdrop-blur-sm">
                {lantern.text}
              </span>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      <form onSubmit={handleSubmit} className="w-full max-w-md flex items-center gap-2">
        <input
          type="text"
          value={draft}
          onChange={(event) => setDraft(event.target.value)}
          placeholder={wishesContent.placeholder}
          maxLength={80}
          className="flex-1 glass px-4 py-3 text-sm text-white placeholder-white/40 focus:outline-none focus:ring-2 focus:ring-blush/50"
        />
        <button
          type="submit"
          aria-label="Send wish"
          className="cta-gradient px-4 py-3 rounded-full hover:scale-105 active:scale-95 transition-transform duration-300"
        >
          <Send size={18} />
        </button>
      </form>
      <p className="text-white/50 text-xs -mt-3">{wishesContent.helper}</p>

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
