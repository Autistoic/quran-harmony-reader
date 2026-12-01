import { Surah } from '@/data/surahs';
import { SurahList } from './SurahSelector';

interface SurahNavigationProps {
  currentSurah: Surah;
  onNavigate: (surah: Surah) => void;
}

export const SurahNavigation = ({ currentSurah, onNavigate }: SurahNavigationProps) => {
  return (
    <aside className="sticky top-20 hidden h-[calc(100vh-6rem)] w-60 shrink-0 flex-col overflow-hidden rounded-2xl border border-border/60 bg-card/70 shadow-xs backdrop-blur-md xl:flex">
      <SurahList currentSurah={currentSurah} onNavigate={onNavigate} />
    </aside>
  );
};
