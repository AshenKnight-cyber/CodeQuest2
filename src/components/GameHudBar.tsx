import React from 'react';
import { Award, Compass, Home, Settings, Volume2, VolumeX } from 'lucide-react';
import type { PlayerProgress, ScreenId } from '../types/game';
import { calculateLevelInfo } from '../utils/progression';

interface GameHudBarProps {
  progress: PlayerProgress;
  screen: ScreenId;
  regionLabel?: string;
  onGoHome: () => void;
  onGoMap: () => void;
  onOpenAchievements: () => void;
  onOpenSettings: () => void;
  onToggleSound: () => void;
}

export const GameHudBar: React.FC<GameHudBarProps> = ({
  progress,
  screen,
  regionLabel,
  onGoHome,
  onGoMap,
  onOpenAchievements,
  onOpenSettings,
  onToggleSound,
}) => {
  const lvl = calculateLevelInfo(progress.xp);

  return (
    <div className="sticky top-0 z-30 border-b border-gold-400/25 bg-midnight-950/95">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-2.5 sm:px-6">
        {/* Left: Navigation back to Map or Home */}
        <div className="flex items-center gap-2 min-w-0">
          <button
            type="button"
            onClick={onGoHome}
            aria-label="Return to Home Screen"
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-gold-400/30 bg-midnight-800/90 text-gold-300 transition hover:border-gold-300 hover:bg-midnight-700 cursor-pointer"
          >
            <Home className="h-4 w-4" />
          </button>

          {screen !== 'MAP' && (
            <button
              type="button"
              onClick={onGoMap}
              className="flex h-10 items-center gap-1.5 rounded-lg border border-gold-400/30 bg-midnight-800/90 px-3 text-xs sm:text-sm font-semibold text-parchment-50 transition hover:border-gold-300 hover:bg-midnight-700 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Compass className="h-4 w-4 text-gold-300" />
              <span>World Map</span>
            </button>
          )}

          {regionLabel && (
            <span className="hidden md:inline-block truncate text-sm font-semibold text-gold-300/90 pl-2">
              {regionLabel}
            </span>
          )}
        </div>

        {/* Center/Right: Adventurer XP & Utility Buttons */}
        <div className="flex items-center gap-3 shrink-0">
          <div className="hidden sm:flex items-center gap-2.5 pr-1">
            <img
              src="/src/assets/images/adventurer_crest_1795674851536.jpg"
              alt={progress.playerName}
              referrerPolicy="no-referrer"
              className="h-8 w-8 rounded-full object-cover border border-gold-400/60"
            />
            <div className="flex flex-col">
              <div className="flex items-center gap-2 text-xs leading-tight">
                <span className="font-semibold text-parchment-50 max-w-[110px] truncate">
                  {progress.playerName}
                </span>
                <span className="text-gold-300 font-semibold tabular-nums">
                  Lv.{lvl.level}
                </span>
                <span className="text-slate-400 tabular-nums">
                  {progress.xp} XP
                </span>
              </div>
              <div className="mt-1 h-1.5 w-28 overflow-hidden rounded-full bg-midnight-700">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-gold-500 to-gold-300 transition-all duration-300"
                  style={{ width: `${lvl.percent}%` }}
                />
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={onOpenAchievements}
            aria-label={`Achievements (${progress.achievements.length} unlocked)`}
            className="flex h-10 items-center gap-1.5 rounded-lg border border-gold-400/30 bg-midnight-800/90 px-3 text-xs font-semibold text-parchment-50 transition hover:border-gold-300 hover:bg-midnight-700 whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Award className="h-4 w-4 text-gold-300" />
            <span className="tabular-nums">{progress.achievements.length}</span>
          </button>

          <button
            type="button"
            onClick={onToggleSound}
            aria-label={progress.soundEnabled ? 'Mute sound effects' : 'Enable sound effects'}
            className="flex h-10 w-10 items-center justify-center rounded-lg border border-gold-400/30 bg-midnight-800/90 text-parchment-100 transition hover:border-gold-300 hover:bg-midnight-700 shrink-0 cursor-pointer"
          >
            {progress.soundEnabled ? (
              <Volume2 className="h-4 w-4 text-gold-300" />
            ) : (
              <VolumeX className="h-4 w-4 text-slate-400" />
            )}
          </button>

          <button
            type="button"
            onClick={onOpenSettings}
            aria-label="Open settings"
            className="flex h-10 w-10 items-center justify-center rounded-lg border border-gold-400/30 bg-midnight-800/90 text-parchment-100 transition hover:border-gold-300 hover:bg-midnight-700 shrink-0 cursor-pointer"
          >
            <Settings className="h-4 w-4 text-gold-300" />
          </button>
        </div>
      </div>
    </div>
  );
};
