import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useAppContext } from '../../context/AppContext';
import { portraitTraits } from '../../data/anniversaryData';

export default function Ch2_Portrait() {
  const { nextChapter, prevChapter } = useAppContext();

  return (
    <div className="flex flex-col gap-6">
      <div className="text-center mb-2">
        <h2 className="font-script text-4xl sm:text-5xl text-blush">Little Things I Adore</h2>
      </div>

      <div className="flex flex-col gap-4">
        {portraitTraits.map((trait, index) => (
          <motion.div
            key={trait.id}
            initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.5, delay: index * 0.05 }}
            className="glass px-6 py-5 flex items-start gap-4"
          >
            <span className="flex-shrink-0 w-12 h-12 rounded-full glass flex items-center justify-center text-2xl">
              {trait.emoji}
            </span>
            <div className="text-left">
              <h3 className="font-sans font-bold text-white text-lg mb-1">{trait.title}</h3>
              <p className="font-sans text-white/80 leading-relaxed tracking-wide text-sm sm:text-base">
                {trait.body}
              </p>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="flex items-center justify-between mt-4">
        <button
          type="button"
          onClick={prevChapter}
          className="glass px-5 py-3 rounded-full flex items-center gap-2 text-white/80 hover:scale-105 active:scale-95 transition-transform duration-300"
        >
          <ChevronLeft size={18} />
          Back
        </button>
        <button
          type="button"
          onClick={nextChapter}
          className="cta-gradient px-6 py-3 rounded-full flex items-center gap-2 font-semibold hover:scale-105 active:scale-95 transition-transform duration-300"
        >
          Next
          <ChevronRight size={18} />
        </button>
      </div>
    </div>
  );
}
