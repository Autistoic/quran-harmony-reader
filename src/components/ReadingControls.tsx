import React from "react";
import { Type, Languages, BookOpenText, Play, ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useTranslation } from "@/i18n";
import { cn } from "@/lib/utils";
import { Surah, surahs } from "@/data/surahs";

interface ReadingControlsProps {
  fontSize: "normal" | "large" | "xlarge";
  onFontSizeChange: (size: "normal" | "large" | "xlarge") => void;
  showTransliteration: boolean;
  onToggleTransliteration: () => void;
  showWordTranslation: boolean;
  onToggleWordTranslation: () => void;
  showVerseTranslation: boolean;
  onToggleVerseTranslation: () => void;
  onListen: () => void;
  currentSurah?: Surah;
  onNavigateSurah?: (surah: Surah) => void;
  className?: string;
}

export const ReadingControls: React.FC<ReadingControlsProps> = ({
  fontSize,
  onFontSizeChange,
  showTransliteration,
  onToggleTransliteration,
  showWordTranslation,
  onToggleWordTranslation,
  showVerseTranslation,
  onToggleVerseTranslation,
  onListen,
  currentSurah,
  onNavigateSurah,
  className,
}) => {
  const { t } = useTranslation();
  const currentSurahIndex = currentSurah ? surahs.findIndex((surah) => surah.id === currentSurah.id) : -1;
  const previousSurah = currentSurahIndex > 0 ? surahs[currentSurahIndex - 1] : null;
  const nextSurah = currentSurahIndex >= 0 && currentSurahIndex < surahs.length - 1 ? surahs[currentSurahIndex + 1] : null;

  return (
    <div
      className={cn(
        "flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-border/60 bg-card/70 p-2 text-xs shadow-xs backdrop-blur-md mb-4",
        className
      )}
    >
      {/* Font scale control */}
      <div className="flex items-center gap-1 bg-background/80 rounded-xl p-1 border border-border/60">
        <span className="text-[10px] uppercase font-semibold text-muted-foreground px-2 hidden sm:inline">
          {t("reader.fontSize")}
        </span>
        <button
          type="button"
          onClick={() => onFontSizeChange("normal")}
          className={cn(
            "px-2.5 py-1 rounded-lg text-xs font-medium transition-all",
            fontSize === "normal"
              ? "bg-primary text-primary-foreground font-semibold shadow-xs"
              : "text-muted-foreground hover:text-foreground"
          )}
          title={t("reader.fontSizeNormal")}
        >
          A
        </button>
        <button
          type="button"
          onClick={() => onFontSizeChange("large")}
          className={cn(
            "px-2.5 py-1 rounded-lg text-sm font-medium transition-all",
            fontSize === "large"
              ? "bg-primary text-primary-foreground font-semibold shadow-xs"
              : "text-muted-foreground hover:text-foreground"
          )}
          title={t("reader.fontSizeLarge")}
        >
          A+
        </button>
        <button
          type="button"
          onClick={() => onFontSizeChange("xlarge")}
          className={cn(
            "px-2.5 py-1 rounded-lg text-base font-medium transition-all",
            fontSize === "xlarge"
              ? "bg-primary text-primary-foreground font-semibold shadow-xs"
              : "text-muted-foreground hover:text-foreground"
          )}
          title={t("reader.fontSizeExtraLarge")}
        >
          A++
        </button>
      </div>

      {/* Visibility Toggles */}
      <div className="flex flex-wrap items-center justify-end gap-1.5">
        {onNavigateSurah && (
          <>
            <Button
              variant="ghost"
              size="icon"
              onClick={() => previousSurah && onNavigateSurah(previousSurah)}
              disabled={!previousSurah}
              className="h-8 w-8 rounded-xl"
              title={previousSurah ? `${t("nav.previous")} ${previousSurah.name}` : t("nav.previous")}
              aria-label={previousSurah ? `${t("nav.previous")} ${previousSurah.name}` : t("nav.previous")}
            >
              <ChevronLeft className="h-4 w-4" />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              onClick={() => nextSurah && onNavigateSurah(nextSurah)}
              disabled={!nextSurah}
              className="h-8 w-8 rounded-xl"
              title={nextSurah ? `${t("nav.next")} ${nextSurah.name}` : t("nav.next")}
              aria-label={nextSurah ? `${t("nav.next")} ${nextSurah.name}` : t("nav.next")}
            >
              <ChevronRight className="h-4 w-4" />
            </Button>
          </>
        )}
        <Button
          variant="secondary"
          size="sm"
          onClick={onListen}
          className="h-8 gap-1.5 rounded-xl border border-primary/40 bg-primary/10 px-2.5 text-xs font-medium text-primary transition-all hover:bg-primary/20 sm:px-3"
          title={t("reader.listenSurah")}
        >
          <Play className="h-3.5 w-3.5" />
          {t("reader.listen")}
        </Button>
        {/* Transliteration toggle button */}
        <Button
          variant={showTransliteration ? "secondary" : "ghost"}
          size="sm"
          onClick={onToggleTransliteration}
          className={cn(
            "h-8 px-2.5 rounded-xl text-xs gap-1.5 border transition-all",
            showTransliteration
              ? "border-primary/40 bg-primary/10 text-primary font-medium"
              : "border-transparent text-muted-foreground hover:text-foreground"
          )}
          title={t(showTransliteration ? "reader.hideTransliteration" : "reader.showTransliteration")}
          aria-pressed={showTransliteration}
        >
          <Type className="h-3.5 w-3.5" />
          <span className="hidden md:inline">{t("reader.transliteration")}</span>
        </Button>

        {/* Word translation toggle button */}
        <Button
          variant={showWordTranslation ? "secondary" : "ghost"}
          size="sm"
          onClick={onToggleWordTranslation}
          className={cn(
            "h-8 px-2.5 rounded-xl text-xs gap-1.5 border transition-all",
            showWordTranslation
              ? "border-primary/40 bg-primary/10 text-primary font-medium"
              : "border-transparent text-muted-foreground hover:text-foreground"
          )}
          title={t(showWordTranslation ? "reader.hideWordTranslation" : "reader.showWordTranslation")}
          aria-pressed={showWordTranslation}
        >
          <Languages className="h-3.5 w-3.5" />
          <span className="hidden md:inline">{t("reader.wordTranslation")}</span>
        </Button>

        {/* Full verse translation toggle button */}
        <Button
          variant={showVerseTranslation ? "secondary" : "ghost"}
          size="sm"
          onClick={onToggleVerseTranslation}
          className={cn(
            "h-8 px-2.5 rounded-xl text-xs gap-1.5 border transition-all",
            showVerseTranslation
              ? "border-primary/40 bg-primary/10 text-primary font-medium"
              : "border-transparent text-muted-foreground hover:text-foreground"
          )}
          title={t(showVerseTranslation ? "reader.hideVerseTranslation" : "reader.showVerseTranslation")}
          aria-pressed={showVerseTranslation}
        >
          <BookOpenText className="h-3.5 w-3.5" />
          <span className="hidden sm:inline">{t("reader.verseTranslation")}</span>
        </Button>
      </div>
    </div>
  );
};
