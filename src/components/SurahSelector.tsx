import { useMemo, useState } from 'react';
import { Check, ChevronDown, Search, X } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Sheet, SheetClose, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { cn } from '@/lib/utils';
import { surahs, Surah } from '@/data/surahs';
import { useTranslation } from '@/i18n';

interface SurahListProps {
  currentSurah: Surah;
  onNavigate: (surah: Surah) => void;
  compact?: boolean;
  onClose?: () => void;
}

export const SurahList = ({ currentSurah, onNavigate, compact = false, onClose }: SurahListProps) => {
  const [search, setSearch] = useState('');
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

  return (
    <div className="flex min-h-0 flex-1 flex-col">
      <div className="flex items-center gap-2 border-b border-border/50 p-3">
        <div className="relative min-w-0 flex-1">
          <Search className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder={t('nav.searchSurah')}
            className="h-9 bg-background/80 pl-9 text-sm"
          />
        </div>
        {onClose && (
          <SheetClose asChild>
            <button
              type="button"
              aria-label={t('common.close')}
              title={t('common.close')}
              onClick={onClose}
              className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              <X className="h-4 w-4" />
            </button>
          </SheetClose>
        )}
      </div>
      <div className="min-h-0 flex-1 space-y-1 overflow-y-auto p-2">
        {filteredSurahs.map((surah) => {
          const isSelected = surah.id === currentSurah.id;
          return (
            <button
              key={surah.id}
              type="button"
              onClick={() => onNavigate(surah)}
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
};

interface SurahSelectorProps extends SurahListProps {
  className?: string;
}

export const SurahSelector = ({ currentSurah, onNavigate, className }: SurahSelectorProps) => {
  const [isOpen, setIsOpen] = useState(false);

  const handleSelect = (surah: Surah) => {
    onNavigate(surah);
    setIsOpen(false);
  };

  return (
    <Sheet open={isOpen} onOpenChange={setIsOpen}>
      <SheetTrigger asChild>
        <button
          type="button"
          aria-label={currentSurah.name}
          title={currentSurah.name}
          className={cn(
            'inline-flex h-8 min-w-0 shrink items-center gap-1.5 rounded-lg px-2 text-xs font-medium text-foreground transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary',
            className
          )}
        >
          <span className="max-w-28 truncate">{currentSurah.name}</span>
          <ChevronDown className="h-3.5 w-3.5 shrink-0 text-muted-foreground" />
        </button>
      </SheetTrigger>
      <SheetContent side="left" hideClose className="flex w-[min(20rem,85vw)] max-w-sm flex-col gap-0 p-0">
        <SurahList currentSurah={currentSurah} onNavigate={handleSelect} onClose={() => setIsOpen(false)} compact />
      </SheetContent>
    </Sheet>
  );
};
