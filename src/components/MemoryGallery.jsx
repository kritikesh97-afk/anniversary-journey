import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X, Camera, ChevronLeft, ChevronRight, RotateCcw } from 'lucide-react';
import { memoryGallery } from '../data/anniversaryData';

function PhotoThumb({ photo, onClick }) {
  const [failed, setFailed] = useState(false);

  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={`Open photo: ${photo.caption}`}
      className="relative aspect-square rounded-2xl overflow-hidden border border-white/20 group"
    >
      {!failed ? (
        <img
          src={photo.src}
          alt={photo.caption}
          onError={() => setFailed(true)}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
      ) : (
        <div className="w-full h-full flex flex-col items-center justify-center gap-2 bg-white/5 text-white/40">
          <Camera size={22} />
          <span className="text-[10px] px-2 text-center leading-snug">Add photo to public/memories/</span>
        </div>
      )}
      <span className="absolute bottom-0 left-0 right-0 px-2 py-1 text-[11px] text-white/90 bg-black/40 backdrop-blur-sm truncate">
        {photo.caption}
      </span>
    </button>
  );
}

export default function MemoryGallery({ onClose, onRestart }) {
  const [lightboxIndex, setLightboxIndex] = useState(null);
  const [failedLightbox, setFailedLightbox] = useState(false);

  const openLightbox = (index) => {
    setFailedLightbox(false);
    setLightboxIndex(index);
  };

  const stepLightbox = (delta) => {
    setFailedLightbox(false);
    setLightboxIndex((prev) => {
      const total = memoryGallery.photos.length;
      return (prev + delta + total) % total;
    });
  };

  const activePhoto = lightboxIndex !== null ? memoryGallery.photos[lightboxIndex] : null;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm px-4 py-8"
      onClick={onClose}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 20 }}
        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        onClick={(event) => event.stopPropagation()}
        className="glass relative w-full max-w-lg max-h-[85vh] overflow-y-auto no-scrollbar px-6 py-8"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close gallery"
          className="absolute top-4 right-4 text-white/60 hover:text-white"
        >
          <X size={18} />
        </button>

        <h3 className="font-script text-3xl text-blush text-center mb-6">
          {memoryGallery.heading}
        </h3>

        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
          {memoryGallery.photos.map((photo, index) => (
            <PhotoThumb key={photo.id} photo={photo} onClick={() => openLightbox(index)} />
          ))}
        </div>

        <motion.button
          type="button"
          onClick={onRestart}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.15 }}
          className="cta-gradient mt-8 w-full px-6 py-4 rounded-full font-semibold flex items-center justify-center gap-2 hover:scale-105 active:scale-95 transition-transform duration-300"
        >
          <RotateCcw size={18} />
          Relive Our Story From The Beginning
        </motion.button>
      </motion.div>

      <AnimatePresence>
        {activePhoto && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] flex items-center justify-center bg-black/85 px-4"
            onClick={(event) => {
              event.stopPropagation();
              setLightboxIndex(null);
            }}
          >
            <button
              type="button"
              aria-label="Previous photo"
              onClick={(event) => {
                event.stopPropagation();
                stepLightbox(-1);
              }}
              className="absolute left-3 sm:left-8 text-white/70 hover:text-white p-2"
            >
              <ChevronLeft size={28} />
            </button>

            <motion.div
              key={activePhoto.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.3 }}
              onClick={(event) => event.stopPropagation()}
              className="max-w-sm w-full flex flex-col items-center gap-3"
            >
              {!failedLightbox ? (
                <img
                  src={activePhoto.src}
                  alt={activePhoto.caption}
                  onError={() => setFailedLightbox(true)}
                  className="w-full max-h-[65vh] object-contain rounded-2xl border border-white/20"
                />
              ) : (
                <div className="w-full aspect-square flex flex-col items-center justify-center gap-3 rounded-2xl border border-white/20 bg-white/5 text-white/40">
                  <Camera size={32} />
                  <span className="text-xs px-4 text-center">
                    Add this photo to public/memories/
                  </span>
                </div>
              )}
              <p className="font-script text-2xl text-blush">{activePhoto.caption}</p>
            </motion.div>

            <button
              type="button"
              aria-label="Next photo"
              onClick={(event) => {
                event.stopPropagation();
                stepLightbox(1);
              }}
              className="absolute right-3 sm:right-8 text-white/70 hover:text-white p-2"
            >
              <ChevronRight size={28} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
