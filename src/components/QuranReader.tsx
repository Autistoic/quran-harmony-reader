import { useState } from 'react';
import { Surah } from '@/data/surahs';
import { useAudioSync } from '@/hooks/useAudioSync';
import { useTimingOverrides } from '@/hooks/useTimingOverrides';
import { useReaderState } from '@/hooks/useReaderState';
import { QuranVerse } from './QuranVerse';
import { AudioPlayer } from './AudioPlayer';
import { SurahHeader } from './SurahHeader';
import { SurahNavigation } from './SurahNavigation';
import { TimingEditorPanel } from './TimingEditorPanel';
import { ReadingControls } from './ReadingControls';
import { useTranslation } from '@/i18n';

interface QuranReaderProps {
    surah: Surah;
    onNavigate?: (surah: Surah) => void;
}

export const QuranReader = ({ surah, onNavigate }: QuranReaderProps) => {
    const [isAudioPlayerVisible, setIsAudioPlayerVisible] = useState(false);
    const { t } = useTranslation();
    const {
        effectiveData: effectiveSurah,
        setWordTiming,
        resetAll,
        hasOverrides,
        overrideCount,
        exportBackup,
        importBackup,
    } = useTimingOverrides(surah, 'surah-');

    const {
        isPlaying,
        playbackError,
        currentTime,
        duration,
        currentWord,
        playbackRate,
        setPlaybackRate,
        skip,
        toggle,
        seek,
        restart,
        pause,
        playFromVerse,
        playFromWord,
        playFromTime,
    } = useAudioSync(effectiveSurah);

    const startSurahPlayback = () => {
        setIsAudioPlayerVisible(true);
        playFromVerse(0);
    };
    const startVersePlayback = (verseIndex: number) => {
        setIsAudioPlayerVisible(true);
        playFromVerse(verseIndex);
    };
    const startWordPlayback = (verseIndex: number, wordIndex: number) => {
        setIsAudioPlayerVisible(true);
        playFromWord(verseIndex, wordIndex);
    };
    const startTimedPlayback = (time: number) => {
        setIsAudioPlayerVisible(true);
        playFromTime(time);
    };

    const {
        getCurrentTime,
        editMode,
        setEditMode,
        openCursor,
        setOpenCursor,
        navCursor,
        hasPrev,
        hasNext,
        showTranslation,
        toggleTranslation,
        fontSize,
        setFontSize,
        showTransliteration,
        setShowTransliteration,
        showWordTranslation,
        setShowWordTranslation,
    } = useReaderState(effectiveSurah.verses, currentTime, effectiveSurah.id);

    return (
        <div className={`min-h-screen bg-background transition-colors ${isAudioPlayerVisible ? 'pb-24 sm:pb-28' : 'pb-8'}`}>
            {/* Background subtle radial pattern */}
            <div className="fixed inset-0 opacity-5 pointer-events-none">
                <div className="absolute inset-0 bg-radial from-primary via-transparent to-transparent" />
            </div>

            <div className="relative mx-auto flex w-full max-w-[82rem] flex-col items-stretch gap-3 px-4 py-4 md:py-6 xl:flex-row xl:items-start xl:gap-6">
                {onNavigate && (
                    <SurahNavigation currentSurah={effectiveSurah} onNavigate={onNavigate} />
                )}

                <main className="min-w-0 w-full max-w-5xl flex-1">
                {/* Surah Header with Bismillah banner */}
                <SurahHeader surah={effectiveSurah} />

                {/* Reading Preferences Toolbar */}
                <ReadingControls
                    fontSize={fontSize}
                    onFontSizeChange={setFontSize}
                    showTransliteration={showTransliteration}
                    onToggleTransliteration={() => setShowTransliteration((prev) => !prev)}
                    showWordTranslation={showWordTranslation}
                    onToggleWordTranslation={() => setShowWordTranslation((prev) => !prev)}
                    showVerseTranslation={showTranslation}
                    onToggleVerseTranslation={toggleTranslation}
                    onListen={startSurahPlayback}
                    currentSurah={effectiveSurah}
                    onNavigateSurah={onNavigate}
                />

                {/* Verses Container */}
                <section
                    aria-label={`Versículos de ${effectiveSurah.name}`}
                    className="mb-6 rounded-3xl border border-border/70 bg-card px-4 py-4 shadow-sm transition-colors sm:px-6 sm:py-6 md:px-10 md:py-8"
                >
                    {effectiveSurah.verses.map((verse, index) => (
                        <QuranVerse
                            key={index}
                            surahId={effectiveSurah.id}
                            verse={verse}
                            verseIndex={index}
                            currentWord={currentWord?.verseIndex === index ? currentWord : null}
                            onPlayVerse={startVersePlayback}
                            onPauseVerse={pause}
                            onPlayWord={startWordPlayback}
                            editMode={editMode}
                            isPlaying={isPlaying}
                            getCurrentTime={getCurrentTime}
                            onUpdateTiming={setWordTiming}
                            onPlayFromTime={startTimedPlayback}
                            onPauseAudio={pause}
                            openCursor={openCursor}
                            onOpenCursorChange={setOpenCursor}
                            onNavCursor={navCursor}
                            hasPrev={hasPrev}
                            hasNext={hasNext}
                            showTranslation={showTranslation}
                            showTransliteration={showTransliteration}
                            showWordTranslation={showWordTranslation}
                            fontSize={fontSize}
                        />
                    ))}
                </section>

                {/* Sticky Audio Player Floating Bar */}
                {isAudioPlayerVisible && (
                    <div className="fixed inset-x-0 bottom-0 z-40">
                        <AudioPlayer
                            isPlaying={isPlaying}
                            currentTime={currentTime}
                            duration={duration}
                            playbackRate={playbackRate}
                            onToggle={toggle}
                            onSeek={seek}
                            onRestart={restart}
                            onSkip={skip}
                            onPlaybackRateChange={setPlaybackRate}
                            title={effectiveSurah.name}
                            playbackError={playbackError}
                        />
                    </div>
                )}

                {/* Timing editor panel */}
                <TimingEditorPanel
                    kind="surah"
                    editMode={editMode}
                    onEditModeChange={setEditMode}
                    effectiveData={effectiveSurah}
                    hasOverrides={hasOverrides}
                    overrideCount={overrideCount}
                    onReset={resetAll}
                    onExportBackup={exportBackup}
                    onImportBackup={importBackup}
                />

                {/* Instructions / Guidance */}
                <p className="text-center text-xs text-muted-foreground mt-8 max-w-md mx-auto leading-relaxed">
                    {editMode
                        ? 'Modo edición activo: tocá una palabra árabe para ajustar sus tiempos.'
                        : 'Tocá cualquier palabra para escucharla o analizar sus letras. Las palabras se iluminan armónicamente con el audio.'}
                </p>
                </main>
            </div>
        </div>
    );
};
