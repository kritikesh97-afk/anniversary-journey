import { AnimatePresence, motion } from 'framer-motion';

const variants = {
  initial: { opacity: 0, scale: 0.97, y: 24 },
  animate: { opacity: 1, scale: 1, y: 0 },
  exit: { opacity: 0, scale: 1.02, y: -24 },
};

export default function ChapterWrapper({ chapterKey, children }) {
  return (
    <div className="relative w-full min-h-screen flex items-center justify-center px-4 py-16 sm:py-20">
      <AnimatePresence mode="wait">
        <motion.div
          key={chapterKey}
          variants={variants}
          initial="initial"
          animate="animate"
          exit="exit"
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="w-full max-w-3xl"
        >
          {children}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
