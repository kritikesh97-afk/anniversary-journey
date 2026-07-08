import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Mail, ChevronLeft, ChevronRight, Images } from 'lucide-react';
import { useAppContext } from '../../context/AppContext';
import { envelopeLetter } from '../../data/anniversaryData';
import MemoryGallery from '../MemoryGallery';

const SWIPE_THRESHOLD = 60;

export default function Ch8_Envelope() {
  const { prevChapter, restartJourney } = useAppContext();
  const [opened, setOpened] = useState(false);
  const [pageIndex, setPageIndex] = useState(0);
  const [galleryOpen, setGalleryOpen] = useState(false);

  const totalPages = envelopeLetter.pages.length;
  const isLastPage = pageIndex === totalPages - 1;

  const goToPage = (index) => {
    setPageIndex(Math.max(0, Math.min(index, totalPages - 1)));
  };

  const handleDragEnd = (event, info) => {
    if (info.offset.x < -SWIPE_THRESHOLD) goToPage(pageIndex + 1);
    else if (info.offset.x > SWIPE_THRESHOLD) goToPage(pageIndex - 1);
  };

  return (
    <div className="flex flex-col items-center gap-8">
      <h2 className="font-script text-4xl sm:text-5xl text-blush text-center">
        {envelopeLetter.heading}
      </h2>

      {!opened ? (
        <button
          type="button"
          onClick={() => setOpened(true)}
          aria-label="Open the envelope"
          className="relative w-72 h-48"
          style={{ perspective: '1000px' }}
        >
          <div className="absolute inset-0 rounded-2xl glass" />
          <motion.div
            initial={{ rotateX: 0 }}
            animate={{ rotateX: 0 }}
            whileHover={{ rotateX: -12 }}
            transition={{ duration: 0.4 }}
            style={{
              transformOrigin: 'top center',
              transformStyle: 'preserve-3d',
              clipPath: 'polygon(0 0, 50% 55%, 100% 0)',
            }}
            className="absolute top-0 left-0 right-0 h-24 bg-gradient-to-br from-pink-400/70 via-purple-400/60 to-indigo-400/70 rounded-t-2xl border-b border-white/20"
          />
          <div className="absolute inset-0 flex flex-col items-center justify-end pb-6 gap-2">
            <Mail size={28} className="text-blush" />
            <span className="text-xs sm:text-sm text-white/80 tracking-wide">Tap to open</span>
          </div>
        </button>
      ) : (
        <div className="w-full max-w-md flex flex-col items-center gap-5">
          <div className="relative w-full glass px-2 py-2 overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.div
                key={pageIndex}
                drag="x"
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.6}
                onDragEnd={handleDragEnd}
                initial={{ opacity: 0, x: 40 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -40 }}
                transition={{ duration: 0.4 }}
                className="px-6 py-8 min-h-[260px] flex flex-col justify-between cursor-grab active:cursor-grabbing"
              >
                <p className="font-display italic text-white/90 leading-relaxed whitespace-pre-line text-sm sm:text-base">
                  {envelopeLetter.pages[pageIndex]}
                </p>
                <span className="text-[11px] text-white/40 tracking-wide mt-4 self-end">
                  Page {pageIndex + 1} / {totalPages}
                </span>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="flex items-center gap-2">
            {envelopeLetter.pages.map((_, index) => (
              <button
                key={`page-dot-${index}`}
                type="button"
                aria-label={`Go to page ${index + 1}`}
                onClick={() => goToPage(index)}
                className={`rounded-full transition-all duration-300 ${
                  index === pageIndex ? 'w-6 h-2 bg-blush' : 'w-2 h-2 bg-white/30'
                }`}
              />
            ))}
          </div>

          <div className="flex items-center justify-between w-full">
            <button
              type="button"
              onClick={() => goToPage(pageIndex - 1)}
              disabled={pageIndex === 0}
              className="glass px-4 py-3 rounded-full text-white/80 flex items-center gap-1 disabled:opacity-30 hover:scale-105 active:scale-95 transition-transform duration-300"
            >
              <ChevronLeft size={16} />
              Prev
            </button>
            <button
              type="button"
              onClick={() => goToPage(pageIndex + 1)}
              disabled={isLastPage}
              className="glass px-4 py-3 rounded-full text-white/80 flex items-center gap-1 disabled:opacity-30 hover:scale-105 active:scale-95 transition-transform duration-300"
            >
              Next
              <ChevronRight size={16} />
            </button>
          </div>

          {isLastPage && (
            <motion.button
              type="button"
              onClick={() => setGalleryOpen(true)}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="cta-gradient mt-2 px-6 py-4 rounded-full font-semibold flex items-center gap-2 hover:scale-105 active:scale-95 transition-transform duration-300"
            >
              <Images size={18} />
              {envelopeLetter.galleryCta}
            </motion.button>
          )}
        </div>
      )}

      <AnimatePresence>
        {galleryOpen && (
          <MemoryGallery
            onClose={() => setGalleryOpen(false)}
            onRestart={restartJourney}
          />
        )}
      </AnimatePresence>

      {!opened && (
        <button
          type="button"
          onClick={prevChapter}
          className="glass px-5 py-3 rounded-full text-white/80 hover:scale-105 active:scale-95 transition-transform duration-300"
        >
          Back
        </button>
      )}
    </div>
  );
}
