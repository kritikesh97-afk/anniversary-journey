import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Zap } from 'lucide-react';
import { useAppContext } from '../../context/AppContext';
import { ledgerMetrics } from '../../data/anniversaryData';

export default function Ch4_Ledger() {
  const { nextChapter, prevChapter } = useAppContext();
  const [animated, setAnimated] = useState(false);

  useEffect(() => {
    const timeout = window.setTimeout(() => setAnimated(true), 150);
    return () => window.clearTimeout(timeout);
  }, []);

  return (
    <div className="flex flex-col gap-6">
      <h2 className="font-script text-4xl sm:text-5xl text-blush text-center">The Romance Ledger</h2>
      <p className="text-center text-white/70 text-sm tracking-wide -mt-2">
        Some things we share simply refuse to stay within limits.
      </p>

      <div className="glass px-6 py-8 flex flex-col gap-6">
        {ledgerMetrics.map((metric) => {
          const cappedWidth = Math.min(metric.value, 100);
          const overflowAmount = Math.max(metric.value - 100, 0);
          return (
            <div key={metric.id} className="flex flex-col gap-2">
              <div className="flex items-center justify-between text-sm sm:text-base">
                <span className="font-sans font-medium text-white/90">{metric.label}</span>
                <span className="font-sans font-semibold text-blush">{metric.value}%</span>
              </div>
              <div className="relative w-full h-3 rounded-full bg-white/10 overflow-visible">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: animated ? `${cappedWidth}%` : 0 }}
                  transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
                  className={`h-full rounded-full bg-gradient-to-r ${metric.color}`}
                />
                {overflowAmount > 0 && (
                  <motion.span
                    initial={{ opacity: 0, scale: 0.6, x: -10 }}
                    animate={
                      animated
                        ? { opacity: 1, scale: 1, x: 0 }
                        : { opacity: 0, scale: 0.6, x: -10 }
                    }
                    transition={{ duration: 0.5, delay: 1.05 }}
                    className="absolute -right-2 -top-2 flex items-center gap-1 px-2 py-0.5 rounded-full cta-gradient text-[10px] font-bold shadow-lg animate-pulseGlow"
                  >
                    <Zap size={10} />+{overflowAmount}
                  </motion.span>
                )}
              </div>
            </div>
          );
        })}
      </div>

      <div className="flex items-center justify-between mt-2">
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
