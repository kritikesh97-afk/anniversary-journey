import { useEffect, useRef } from 'react';
import { Music, VolumeX } from 'lucide-react';
import { useAppContext } from '../context/AppContext';
import { audioTrack } from '../data/anniversaryData';

export default function AmbientAudio() {
  const { audioPlaying, toggleAudio, registerAudioElement } = useAppContext();
  const audioRef = useRef(null);

  useEffect(() => {
    registerAudioElement(audioRef.current);
    return () => registerAudioElement(null);
  }, [registerAudioElement]);

  return (
    <div className="fixed top-4 right-4 z-50">
      <audio ref={audioRef} src={audioTrack.src} loop preload="none" />
      <button
        type="button"
        onClick={toggleAudio}
        aria-pressed={audioPlaying}
        aria-label={audioPlaying ? 'Pause ambient music' : 'Play ambient music'}
        className="glass flex items-center gap-2 px-3 py-2 rounded-full hover:scale-105 active:scale-95 transition-transform duration-300"
      >
        {audioPlaying ? (
          <Music size={16} className="text-blush" />
        ) : (
          <VolumeX size={16} className="text-white/60" />
        )}
        <span className="flex items-end gap-[2px] h-3.5" aria-hidden="true">
          {[0, 1, 2, 3].map((bar) => (
            <span
              key={bar}
              className={`w-[3px] rounded-full origin-bottom ${
                audioPlaying ? 'bg-pink-300 animate-waveform' : 'bg-white/30 h-1.5'
              }`}
              style={
                audioPlaying
                  ? { height: '14px', animationDelay: `${bar * 0.15}s` }
                  : undefined
              }
            />
          ))}
        </span>
      </button>
    </div>
  );
}
