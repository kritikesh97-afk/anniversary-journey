import { createContext, useContext, useState, useRef, useCallback, useMemo } from 'react';

const AppContext = createContext(null);

export const TOTAL_CHAPTERS = 8;

export function AppProvider({ children }) {
  const [currentChapter, setCurrentChapter] = useState(0);
  const [audioPlaying, setAudioPlaying] = useState(false);
  const [audioReady, setAudioReady] = useState(false);
  const [textIndexes, setTextIndexes] = useState({});
  const [unlockedMilestones, setUnlockedMilestones] = useState([]);
  const [gardenFound, setGardenFound] = useState([]);
  const audioElementRef = useRef(null);

  const goToChapter = useCallback((index) => {
    const clamped = Math.max(0, Math.min(index, TOTAL_CHAPTERS - 1));
    setCurrentChapter(clamped);
  }, []);

  const nextChapter = useCallback(() => {
    setCurrentChapter((prev) => Math.min(prev + 1, TOTAL_CHAPTERS - 1));
  }, []);

  const prevChapter = useCallback(() => {
    setCurrentChapter((prev) => Math.max(prev - 1, 0));
  }, []);

  const restartJourney = useCallback(() => {
    setUnlockedMilestones([]);
    setGardenFound([]);
    setTextIndexes({});
    setCurrentChapter(0);
  }, []);

  const setTextIndex = useCallback((key, value) => {
    setTextIndexes((prev) => ({ ...prev, [key]: value }));
  }, []);

  const unlockMilestone = useCallback((id) => {
    setUnlockedMilestones((prev) => (prev.includes(id) ? prev : [...prev, id]));
  }, []);

  const toggleAudio = useCallback(() => {
    const el = audioElementRef.current;
    if (!el) return;
    if (audioPlaying) {
      el.pause();
      setAudioPlaying(false);
    } else {
      el.play()
        .then(() => setAudioPlaying(true))
        .catch(() => setAudioPlaying(false));
    }
  }, [audioPlaying]);

  const registerAudioElement = useCallback((el) => {
    audioElementRef.current = el;
    setAudioReady(!!el);
  }, []);

  const value = useMemo(
    () => ({
      currentChapter,
      goToChapter,
      nextChapter,
      prevChapter,
      restartJourney,
      audioPlaying,
      toggleAudio,
      registerAudioElement,
      audioReady,
      textIndexes,
      setTextIndex,
      unlockedMilestones,
      unlockMilestone,
      gardenFound,
      setGardenFound,
    }),
    [
      currentChapter,
      goToChapter,
      nextChapter,
      prevChapter,
      restartJourney,
      audioPlaying,
      toggleAudio,
      registerAudioElement,
      audioReady,
      textIndexes,
      setTextIndex,
      unlockedMilestones,
      unlockMilestone,
      gardenFound,
    ]
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useAppContext() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useAppContext must be used within an AppProvider');
  return ctx;
}
