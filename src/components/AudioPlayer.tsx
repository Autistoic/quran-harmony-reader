import { useEffect } from 'react';
import { Play, Pause, RotateCcw, RotateCw, Gauge } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Slider } from '@/components/ui/slider';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { useTranslation } from '@/i18n';
import { toast } from 'sonner';

interface AudioPlayerProps {
  isPlaying: boolean;
  currentTime: number;
  duration: number;
  playbackRate?: number;
  onToggle: () => void;
  onSeek: (time: number) => void;
  onRestart: () => void;
  onSkip?: (seconds: number) => void;
  onPlaybackRateChange?: (rate: number) => void;
  title?: string;
  playbackError?: boolean;
}

const formatTime = (seconds: number): string => {
  if (isNaN(seconds) || seconds < 0) return '0:00';
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins}:${secs.toString().padStart(2, '0')}`;
};

export const AudioPlayer = ({
  isPlaying,
  currentTime,
  duration,
  playbackRate = 1,
  onToggle,
  onSeek,
  onRestart,
  onSkip,
  onPlaybackRateChange,
  title,
  playbackError = false,
}: AudioPlayerProps) => {
  const { t } = useTranslation();
  const speeds = [0.75, 1, 1.25];

  useEffect(() => {
    if (playbackError) {
      toast.error(t('reader.audioPlaybackError') || 'No se pudo reproducir el audio.');
    }
  }, [playbackError, t]);

  return (
    <div className="w-full border-t border-border/80 bg-card/95 shadow-lg backdrop-blur-xl">
      <div className="mx-auto flex max-w-5xl flex-col gap-1.5 px-3 py-2 sm:px-4">
        {/* Top: optional title or scrubber */}
        <div className="flex items-center gap-2">
          <span className="w-9 shrink-0 text-right font-mono text-[10px] text-muted-foreground sm:text-xs">
            {formatTime(currentTime)}
          </span>
          <Slider
            value={[currentTime]}
            max={duration || 100}
            step={0.1}
            onValueChange={(value) => onSeek(value[0])}
            className="flex-1 cursor-pointer"
            aria-label="Progreso del audio"
          />
          <span className="w-9 shrink-0 font-mono text-[10px] text-muted-foreground sm:text-xs">
            {formatTime(duration)}
          </span>
        </div>

        {/* Bottom controls row */}
        <div className="mt-0 flex items-center justify-between gap-2">
          {/* Left: Restart & Rewind 5s */}
          <div className="flex min-w-0 items-center gap-1">
            {title && <span className="mr-1 max-w-[7rem] truncate text-xs font-medium text-foreground sm:max-w-[12rem]">{title}</span>}
            <Button
              variant="ghost"
              size="icon"
              onClick={onRestart}
              className="h-8 w-8 rounded-full text-muted-foreground transition-colors hover:text-foreground"
              title="Reiniciar"
              aria-label="Reiniciar audio"
            >
              <RotateCcw className="h-4 w-4" />
            </Button>
            {onSkip && (
              <Button
                variant="ghost"
                size="icon"
                onClick={() => onSkip(-5)}
                className="h-8 w-8 rounded-full text-muted-foreground transition-colors hover:text-foreground"
                title="Retroceder 5 segundos"
                aria-label="Retroceder 5 segundos"
              >
                <span className="text-[10px] font-bold">-5s</span>
              </Button>
            )}
          </div>

          {/* Center: Play/Pause button */}
          <div className="flex items-center gap-2">
            <Button
              onClick={onToggle}
              size="icon"
              className="h-9 w-9 rounded-full bg-primary text-primary-foreground shadow-sm transition-all hover:bg-primary/90 active:scale-95"
              aria-label={isPlaying ? "Pausar recitación" : "Reproducir recitación"}
            >
              {isPlaying ? (
                <Pause className="h-5 w-5" />
              ) : (
                <Play className="h-5 w-5 ml-0.5" />
              )}
            </Button>
          </div>

          {/* Right: Forward 5s & Speed control */}
          <div className="flex items-center gap-1">
            {onSkip && (
              <Button
                variant="ghost"
                size="icon"
                onClick={() => onSkip(5)}
                className="h-8 w-8 rounded-full text-muted-foreground transition-colors hover:text-foreground"
                title="Adelantar 5 segundos"
                aria-label="Adelantar 5 segundos"
              >
                <span className="text-[10px] font-bold">+5s</span>
              </Button>
            )}

            {onPlaybackRateChange && (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="h-8 px-2 rounded-xl text-xs font-semibold text-muted-foreground hover:text-foreground gap-1"
                    title="Velocidad de reproducción"
                    aria-label={`Velocidad actual: ${playbackRate}x`}
                  >
                    <span>{playbackRate}x</span>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="min-w-[6rem] bg-popover/95 backdrop-blur-md">
                  {speeds.map((rate) => (
                    <DropdownMenuItem
                      key={rate}
                      onClick={() => onPlaybackRateChange(rate)}
                      className={`cursor-pointer text-xs justify-center font-medium ${
                        playbackRate === rate ? "bg-primary/10 text-primary font-bold" : ""
                      }`}
                    >
                      {rate}x
                    </DropdownMenuItem>
                  ))}
                </DropdownMenuContent>
              </DropdownMenu>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
