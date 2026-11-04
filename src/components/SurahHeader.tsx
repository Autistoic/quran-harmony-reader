import { Surah } from '@/data/surahs';
import { useTranslation } from '@/i18n';

interface SurahHeaderProps {
  surah: Surah;
}

export const SurahHeader = ({ surah }: SurahHeaderProps) => {
  const { t } = useTranslation();
  const verseCount = surah.verses.length;

  return (
    <header className="relative mb-5 overflow-hidden rounded-3xl border border-border/70 bg-card/60 p-4 shadow-sm backdrop-blur-md sm:p-5 md:p-6">
      {/* Decorative background glow */}
      <div className="absolute inset-0 bg-radial from-primary/5 via-transparent to-transparent pointer-events-none" />

      {/* Surah metadata badge */}
      <div className="grid gap-2 text-center md:grid-cols-[1fr_auto] md:items-center md:gap-x-6 md:gap-y-1 md:text-left">
      <div className="mx-auto inline-flex w-fit items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-primary md:mx-0 md:mb-1">
        <span>Sura {surah.id}</span>
        <span>•</span>
        <span>{verseCount} {t("nav.verses") || "aleyas"}</span>
      </div>

      {/* Grand Arabic Name */}
      <div className="md:col-start-2 md:row-span-2 md:row-start-1">
        <h1 className="font-quran-arabic text-5xl font-normal tracking-wide text-foreground drop-shadow-2xs select-none sm:text-6xl md:text-7xl">
          {surah.arabicName}
        </h1>
      </div>

      {/* Transliterated English/Spanish Title */}
      <h2 className="mt-0.5 font-transliteration text-xl font-medium text-primary sm:text-2xl">
        {surah.name}
      </h2>
      </div>

      {/* Islamic Ornamental Divider */}
      <div className="mx-auto my-3 flex max-w-xs items-center justify-center gap-3 md:my-2">
        <div className="h-px flex-1 bg-gradient-to-r from-transparent to-accent/60" />
        <div className="w-2.5 h-2.5 rotate-45 bg-accent/80 border border-background shadow-xs" />
        <div className="h-px flex-1 bg-gradient-to-l from-transparent to-accent/60" />
      </div>

      {/* Bismillah calligraphy banner for all surahs except Tawbah (Surah 9) */}
      {surah.id !== 9 && (
        <div className="text-center">
        <div className="relative inline-block rounded-2xl border border-border/60 bg-secondary/30 px-6 py-2">
          <p
            className="font-quran-arabic text-2xl sm:text-3xl text-foreground/90 tracking-wide select-none"
            dir="rtl"
            aria-label="En el nombre de Dios, el Clemente, el Misericordioso"
          >
            بِسْمِ ٱللَّهِ ٱلرَّحْمَـٰنِ ٱلرَّحِيمِ
          </p>
        </div>
        </div>
      )}
    </header>
  );
};
