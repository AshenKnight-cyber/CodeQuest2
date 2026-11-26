import React, { useEffect } from 'react';
import { motion } from 'motion/react';
import {
  Award,
  Compass,
  Flame,
  Play,
  Settings,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { ACHIEVEMENTS } from '../data/achievements';
import { WORLD_REGIONS, getWorldById } from '../data/worlds';
import type { PlayerProgress } from '../types/game';
import { calculateLevelInfo } from '../utils/progression';

interface HomeScreenProps {
  progress: PlayerProgress;
  onContinueAdventure: () => void;
  onOpenMap: () => void;
  onOpenAchievements: () => void;
  onOpenSettings: () => void;
  onToggleSound: () => void;
}

const AMBIENT_MOTES = [
  { left: '62%', top: '76%', delay: '0s', duration: '6.2s', color: '#f5d27a', size: 5 },
  { left: '70%', top: '64%', delay: '1.1s', duration: '7.1s', color: '#38bdf8', size: 4 },
  { left: '78%', top: '80%', delay: '2.2s', duration: '5.8s', color: '#f5d27a', size: 6 },
  { left: '86%', top: '52%', delay: '0.6s', duration: '6.8s', color: '#7dd3fc', size: 5 },
  { left: '91%', top: '38%', delay: '1.8s', duration: '5.4s', color: '#38bdf8', size: 4 },
  { left: '74%', top: '44%', delay: '2.9s', duration: '7.4s', color: '#fde68a', size: 4 },
  { left: '56%', top: '84%', delay: '1.4s', duration: '6.5s', color: '#34d399', size: 4 },
  { left: '83%', top: '70%', delay: '3.4s', duration: '6.0s', color: '#fde68a', size: 5 },
];

export const HomeScreen: React.FC<HomeScreenProps> = ({
  progress,
  onContinueAdventure,
  onOpenMap,
  onOpenAchievements,
  onOpenSettings,
  onToggleSound,
}) => {
  const lvl = calculateLevelInfo(progress.xp);
  const currentWorld = getWorldById(progress.currentWorldId);
  const completedCount = Object.values(progress.worlds).filter(
    (w) => w.completed
  ).length;
  const hasStarted = progress.xp > 0 || completedCount > 0;

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'BUTTON' ||
          target.closest('[role="dialog"]'))
      ) {
        return;
      }
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        onContinueAdventure();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onContinueAdventure]);

  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-midnight-950 flex flex-col justify-between">
      {/* Illustrated Key-Art Backdrop + Subtle Floating Magic Motes */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <img
          src="/src/assets/images/home_kingdom_backdrop_1795674848665.jpg"
          alt=""
          aria-hidden="true"
          referrerPolicy="no-referrer"
          className="h-full w-full object-cover object-right lg:object-center"
        />
        {/* Measured scrim keeping left third calm & readable while showing castle & crystal tower on right */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(90deg, rgba(8,14,29,0.96) 0%, rgba(8,14,29,0.88) 42%, rgba(8,14,29,0.34) 74%, rgba(8,14,29,0.22) 100%)',
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(8,14,29,0.5) 0%, rgba(8,14,29,0) 25%, rgba(8,14,29,0.8) 100%)',
          }}
        />
        {AMBIENT_MOTES.map((mote, i) => (
          <span
            key={i}
            aria-hidden="true"
            className="animate-ember-drift hidden sm:block absolute rounded-full"
            style={{
              left: mote.left,
              top: mote.top,
              width: `${mote.size}px`,
              height: `${mote.size}px`,
              backgroundColor: mote.color,
              boxShadow: `0 0 12px ${mote.color}`,
              animationDelay: mote.delay,
              animationDuration: mote.duration,
            }}
          />
        ))}
      </div>

      {/* Top utility corner (Sound + Settings only — no website nav bar) */}
      <div className="relative z-10 mx-auto flex w-full max-w-6xl items-center justify-end gap-2.5 px-5 pt-5 sm:px-8">
        <button
          type="button"
          onClick={onToggleSound}
          aria-label={progress.soundEnabled ? 'Mute sound effects' : 'Enable sound effects'}
          className="flex h-11 items-center gap-2 rounded-xl border border-gold-400/35 bg-midnight-900/85 px-3.5 text-sm font-semibold text-parchment-50 transition hover:border-gold-300 hover:bg-midnight-800 cursor-pointer"
        >
          {progress.soundEnabled ? (
            <>
              <Volume2 className="h-4 w-4 text-gold-300" />
              <span className="hidden sm:inline">Sound On</span>
            </>
          ) : (
            <>
              <VolumeX className="h-4 w-4 text-slate-400" />
              <span className="hidden sm:inline">Sound Off</span>
            </>
          )}
        </button>

        <button
          type="button"
          onClick={onOpenSettings}
          aria-label="Open Settings"
          className="flex h-11 items-center gap-2 rounded-xl border border-gold-400/35 bg-midnight-900/85 px-3.5 text-sm font-semibold text-parchment-50 transition hover:border-gold-300 hover:bg-midnight-800 cursor-pointer"
        >
          <Settings className="h-4 w-4 text-gold-300" />
          <span className="hidden sm:inline">Settings</span>
        </button>
      </div>

      {/* Main Left-Anchored Storybook Title Lockup + Adventurer Profile */}
      <main className="relative z-10 mx-auto flex w-full max-w-6xl flex-1 items-center px-5 py-8 sm:px-8">
        <div className="w-full max-w-xl flex flex-col gap-7">
          {/* Animated Bespoke SVG Title Crest + Shimmer Wordmark */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col gap-3"
          >
            <div className="flex items-center gap-4">
              <motion.div
                whileHover={{ scale: 1.07, rotate: -3 }}
                transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                className="relative flex h-18 w-18 shrink-0 items-center justify-center"
                aria-hidden="true"
              >
                {/* Rotating Arcane Rune Halo */}
                <svg
                  viewBox="0 0 84 84"
                  className="pointer-events-none absolute inset-0 h-full w-full animate-spin-slow"
                >
                  <circle
                    cx="42"
                    cy="42"
                    r="38"
                    fill="none"
                    stroke="#f5d27a"
                    strokeOpacity="0.4"
                    strokeWidth="1.4"
                    strokeDasharray="6 6"
                  />
                  <circle cx="42" cy="4" r="2.2" fill="#f5d27a" />
                  <circle cx="42" cy="80" r="2.2" fill="#38bdf8" />
                </svg>

                {/* Counter-Rotating Inner Arcane Orbit */}
                <svg
                  viewBox="0 0 84 84"
                  className="pointer-events-none absolute inset-0 h-full w-full animate-spin-reverse-slow"
                >
                  <circle
                    cx="42"
                    cy="42"
                    r="31"
                    fill="none"
                    stroke="#38bdf8"
                    strokeOpacity="0.28"
                    strokeWidth="1"
                    strokeDasharray="3 8"
                  />
                </svg>

                {/* Floating Crest Shield + Breathing Crystal */}
                <svg
                  viewBox="0 0 64 64"
                  className="relative h-14 w-14 animate-float-slow drop-shadow-[0_6px_16px_rgba(56,189,248,0.28)]"
                >
                  <defs>
                    <linearGradient id="crestGold" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#fae099" />
                      <stop offset="100%" stopColor="#b87c18" />
                    </linearGradient>
                    <linearGradient id="crystalCyan" x1="0" y1="0" x2="1" y2="1">
                      <stop offset="0%" stopColor="#bae6fd" />
                      <stop offset="50%" stopColor="#38bdf8" />
                      <stop offset="100%" stopColor="#1d4ed8" />
                    </linearGradient>
                  </defs>
                  <path
                    d="M32 4 L56 14 L52 40 L32 60 L12 40 L8 14 Z"
                    fill="#0d162a"
                    stroke="url(#crestGold)"
                    strokeWidth="3"
                  />
                  <g className="animate-crystal-breath">
                    <polygon
                      points="32,12 43,31 32,49 21,31"
                      fill="url(#crystalCyan)"
                      stroke="#f5d27a"
                      strokeWidth="1.6"
                    />
                    <path
                      d="M32 12 L32 49 M21 31 L43 31"
                      stroke="#e0f2fe"
                      strokeOpacity="0.7"
                      strokeWidth="1.2"
                    />
                  </g>
                  {/* Twinkling Corner Sparks */}
                  <circle cx="15" cy="18" r="1.6" fill="#fde68a" className="animate-rune-pulse" />
                  <circle
                    cx="49"
                    cy="18"
                    r="1.6"
                    fill="#7dd3fc"
                    className="animate-rune-pulse"
                    style={{ animationDelay: '0.8s' }}
                  />
                </svg>
              </motion.div>

              <div>
                <h1
                  className="logo-shimmer-text text-4xl sm:text-5xl font-extrabold tracking-wider leading-none drop-shadow-[0_4px_18px_rgba(4,8,18,0.85)]"
                >
                  CODE QUEST
                </h1>
                <p className="mt-1.5 text-base sm:text-lg font-medium text-gold-300">
                  Master the logic. Shape the adventure.
                </p>
              </div>
            </div>

            <p className="text-sm sm:text-base text-parchment-100/90 max-w-lg leading-relaxed">
              The Kingdom of Logic has lost its Crystal of Decisions. Master
              Python conditionals and loops across the Kingdom and The Endless
              Forest to restore harmony to every realm.
            </p>
          </motion.div>

          {/* Adventurer Profile Plaque */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.28, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="quest-panel rounded-2xl p-4 sm:p-5"
          >
            <div className="flex items-center gap-4">
              <img
                src="/src/assets/images/adventurer_crest_1795674851536.jpg"
                alt={`Adventurer ${progress.playerName}`}
                referrerPolicy="no-referrer"
                className="h-16 w-16 shrink-0 rounded-xl object-cover border-2 border-gold-400/70"
              />
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <div>
                    <h2 className="text-lg font-bold text-parchment-50 truncate">
                      {progress.playerName}
                    </h2>
                    <p className="text-xs font-medium text-gold-300">
                      Level {lvl.level} · {lvl.title}
                    </p>
                  </div>
                  <div className="flex items-center gap-1.5 text-sm font-semibold text-amber-300 tabular-nums">
                    <Flame className="h-4 w-4 text-amber-400" />
                    <span>
                      {progress.streakDays}{' '}
                      {progress.streakDays === 1 ? 'Day' : 'Days'} Streak
                    </span>
                  </div>
                </div>

                {/* Animated XP Bar */}
                <div className="mt-3">
                  <div className="flex items-center justify-between text-xs text-slate-300 mb-1 tabular-nums">
                    <span>Experience: {progress.xp} XP</span>
                    <span>
                      {lvl.currentLevelXp} / {lvl.nextLevelXp} to Lv.
                      {lvl.level + 1}
                    </span>
                  </div>
                  <div className="h-2.5 w-full overflow-hidden rounded-full bg-midnight-950 border border-gold-400/20">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-gold-600 via-gold-400 to-gold-300 transition-all duration-500"
                      style={{ width: `${Math.max(4, lvl.percent)}%` }}
                    />
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-3.5 flex flex-wrap items-center justify-between gap-2 border-t border-gold-400/15 pt-3 text-xs text-slate-300">
              <span>
                Current Realm:{' '}
                <strong className="text-parchment-50">
                  {currentWorld.name}
                </strong>
              </span>
              <span className="tabular-nums">
                {completedCount} / {WORLD_REGIONS.length} Realms Cleared ·{' '}
                {progress.achievements.length} / {ACHIEVEMENTS.length} Badges
              </span>
            </div>
          </motion.div>

          {/* Action Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.28, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3"
          >
            <motion.button
              type="button"
              data-start="true"
              onClick={onContinueAdventure}
              whileHover={{ y: -2, scale: 1.015 }}
              whileTap={{ scale: 0.98 }}
              transition={{ duration: 0.15 }}
              className="gold-cta flex min-h-12 items-center justify-center gap-2.5 rounded-xl px-6 py-3 text-base font-bold cursor-pointer whitespace-nowrap"
            >
              <Play className="h-5 w-5 fill-current" />
              <span>
                {hasStarted ? 'Continue Adventure' : 'Begin Adventure'}
              </span>
            </motion.button>

            <motion.button
              type="button"
              onClick={onOpenMap}
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
              transition={{ duration: 0.15 }}
              className="flex min-h-12 items-center justify-center gap-2 rounded-xl border border-gold-400/45 bg-midnight-900/90 px-5 py-3 text-sm font-semibold text-parchment-50 transition hover:border-gold-300 hover:bg-midnight-800 cursor-pointer whitespace-nowrap"
            >
              <Compass className="h-4 w-4 text-gold-300" />
              <span>World Map</span>
            </motion.button>

            <motion.button
              type="button"
              onClick={onOpenAchievements}
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
              transition={{ duration: 0.15 }}
              className="flex min-h-12 items-center justify-center gap-2 rounded-xl border border-gold-400/35 bg-midnight-900/80 px-5 py-3 text-sm font-semibold text-parchment-100 transition hover:border-gold-300 hover:bg-midnight-800 cursor-pointer whitespace-nowrap"
            >
              <Award className="h-4 w-4 text-gold-300" />
              <span>Achievements</span>
            </motion.button>
          </motion.div>
        </div>
      </main>

      {/* Clean single-line control hint in bottom safe margin */}
      <div className="relative z-10 mx-auto w-full max-w-6xl px-5 pb-5 sm:px-8">
        <p className="text-xs text-slate-300/85">
          Press Enter to start · Progress saved automatically in your browser ·
          Python 3 Conditionals &amp; Loops Adventure
        </p>
      </div>
    </div>
  );
};
