import { useMemo, useState } from 'react';
import { BookOpen, Check, ListFilter, Search } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet';
import { cn } from '@/lib/utils';
import { surahs, Surah } from '@/data/surahs';
import { useTranslation } from '@/i18n';

interface SurahNavigationProps {
  currentSurah: Surah;
  onNavigate: (surah: Surah) => void;
}

export const SurahNavigation = ({ currentSurah, onNavigate }: SurahNavigationProps) => {
  const [search, setSearch] = useState('');
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const { t } = useTranslation();
  const filteredSurahs = useMemo(() => {
    const query = search.trim().toLowerCase();
    if (!query) return surahs;
    return surahs.filter((surah) =>
      surah.id.toString() === query ||
      surah.name.toLowerCase().includes(query) ||
      surah.arabicName.includes(query)
    );
  }, [search]);

  const renderSurahList = (compact = false, closeOnSelect = false) => (
    <div className="flex min-h-0 flex-1 flex-col">
      <div className="relative border-b border-border/50 p-3">
        <Search className="absolute left-6 top-5 h-4 w-4 text-muted-foreground" />
        <Input
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          placeholder={t('nav.searchSurah')}
          className="h-9 bg-background/80 pl-9 text-sm"
        />
      </div>
      <div className="min-h-0 flex-1 space-y-1 overflow-y-auto p-2">
        {filteredSurahs.map((surah) => {
          const isSelected = surah.id === currentSurah.id;
          return (
            <button
              key={surah.id}
              type="button"
              onClick={() => {
                onNavigate(surah);
                if (closeOnSelect) setIsMobileOpen(false);
              }}
              aria-current={isSelected ? 'page' : undefined}
              className={cn(
                'flex w-full items-center justify-between gap-2 rounded-xl px-2.5 py-2.5 text-left transition-colors',
                isSelected
                  ? 'border border-primary/30 bg-primary/10 text-foreground'
                  : 'border border-transparent text-foreground/80 hover:bg-muted/60 hover:text-foreground'
              )}
            >
              <span className="flex min-w-0 items-center gap-2.5">
                <span className={cn(
                  'flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-xs font-semibold',
                  isSelected ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground'
                )}>
                  {surah.id}
                </span>
                <span className="min-w-0">
                  <span className="block truncate text-sm font-medium">{surah.name}</span>
                  {!compact && <span className="mt-1 block text-xs text-muted-foreground">{surah.verses.length} {t('nav.verses')}</span>}
                </span>
              </span>
              <span className="flex shrink-0 items-center gap-2">
                <span className="font-quran-arabic text-lg text-primary">{surah.arabicName}</span>
                {isSelected && <Check className="h-4 w-4 text-primary" />}
              </span>
            </button>
          );
        })}
        {filteredSurahs.length === 0 && (
          <p className="px-3 py-8 text-center text-sm text-muted-foreground">{t('nav.noSurahFound')}</p>
        )}
      </div>
    </div>
  );

  return (
    <>
      <aside className="sticky top-20 hidden h-[calc(100vh-6rem)] w-60 shrink-0 flex-col overflow-hidden rounded-2xl border border-border/60 bg-card/70 shadow-xs backdrop-blur-md xl:flex">
        <div className="flex items-center gap-2 border-b border-border/50 px-4 py-3">
          <BookOpen className="h-4 w-4 text-primary" />
          <h2 className="text-sm font-semibold">{t('nav.selectSurah')}</h2>
        </div>
        {renderSurahList()}
      </aside>

      <div className="mb-3 xl:hidden">
        <Sheet open={isMobileOpen} onOpenChange={setIsMobileOpen}>
          <SheetTrigger asChild>
            <button
              type="button"
              onClick={() => setIsMobileOpen(true)}
              className="flex h-10 w-full items-center justify-between rounded-xl border border-border/60 bg-card/70 px-3 text-sm shadow-xs transition-colors hover:bg-muted/60"
            >
              <span className="flex items-center gap-2">
                <ListFilter className="h-4 w-4 text-primary" />
                <span>{t('nav.selectSurah')}</span>
              </span>              
            </button>
          </SheetTrigger>
          <SheetContent side="left" className="flex w-[min(20rem,85vw)] max-w-sm flex-col gap-0 p-0">
            <SheetHeader className="border-b border-border/50 bg-muted/30 p-4 pr-12 text-left">
              <SheetTitle className="flex items-center gap-2 text-base">
                <BookOpen className="h-4 w-4 text-primary" />
                {t('nav.selectSurah')}
              </SheetTitle>
            </SheetHeader>
            {renderSurahList(true, true)}
          </SheetContent>
        </Sheet>
      </div>
    </>
  );
};
