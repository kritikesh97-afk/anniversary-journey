import { useAppContext } from './context/AppContext';
import AmbientAudio from './components/AmbientAudio';
import ParticleCanvas from './components/ParticleCanvas';
import ChapterWrapper from './components/ChapterWrapper';
import Ch1_Loader from './components/Chapters/Ch1_Loader';
import Ch2_Portrait from './components/Chapters/Ch2_Portrait';
import Ch3_Carousel from './components/Chapters/Ch3_Carousel';
import Ch4_Ledger from './components/Chapters/Ch4_Ledger';
import Ch5_Mirror from './components/Chapters/Ch5_Mirror';
import Ch6_Garden from './components/Chapters/Ch6_Garden';
import Ch7_Wishes from './components/Chapters/Ch7_Wishes';
import Ch8_Envelope from './components/Chapters/Ch8_Envelope';

const CHAPTERS = [
  Ch1_Loader,
  Ch2_Portrait,
  Ch3_Carousel,
  Ch4_Ledger,
  Ch5_Mirror,
  Ch6_Garden,
  Ch7_Wishes,
  Ch8_Envelope,
];

export default function App() {
  const { currentChapter } = useAppContext();
  const ActiveChapter = CHAPTERS[currentChapter];

  return (
    <div className="bg-sunset min-h-screen w-full overflow-x-hidden">
      <AmbientAudio />
      <ParticleCanvas />
      <ChapterWrapper chapterKey={currentChapter}>
        <ActiveChapter />
      </ChapterWrapper>
    </div>
  );
}
