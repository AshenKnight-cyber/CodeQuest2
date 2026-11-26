import React, { useState } from 'react';
import {
  Award,
  BookOpen,
  Castle,
  CheckCircle2,
  Crown,
  KeyRound,
  Layers,
  Lock,
  Repeat,
  Sparkles,
  Star,
  Trash2,
  Trees,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import { ACHIEVEMENTS } from '../data/achievements';
import type { AchievementDef, PlayerProgress } from '../types/game';

interface AchievementsModalProps {
  progress: PlayerProgress;
  onClose: () => void;
}

const AchievementIcon: React.FC<{ icon: AchievementDef['icon']; unlocked: boolean }> = ({
  icon,
  unlocked,
}) => {
  const cls = `h-5 w-5 ${unlocked ? 'text-gold-300' : 'text-slate-500'}`;
  switch (icon) {
    case 'scroll':
      return <BookOpen className={cls} />;
    case 'gate':
      return <KeyRound className={cls} />;
    case 'forest':
      return <Trees className={cls} />;
    case 'rune':
      return <Sparkles className={cls} />;
    case 'tower':
      return <Castle className={cls} />;
    case 'spark':
      return <Award className={cls} />;
    case 'star':
      return <Star className={cls} />;
    case 'crown':
      return <Crown className={cls} />;
    case 'repeat':
      return <Repeat className={cls} />;
    case 'layers':
      return <Layers className={cls} />;
  }
};

export const AchievementsModal: React.FC<AchievementsModalProps> = ({
  progress,
  onClose,
}) => {
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-midnight-950/85 p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="achievements-modal-title"
    >
      <div className="quest-panel relative flex max-h-[88vh] w-full max-w-2xl flex-col rounded-2xl overflow-hidden">
        <div className="flex items-center justify-between border-b border-gold-400/25 px-6 py-4">
          <div>
            <h2
              id="achievements-modal-title"
              className="text-xl font-bold text-parchment-50"
            >
              Hall of Achievements
            </h2>
            <p className="text-xs text-slate-300 tabular-nums">
              {progress.achievements.length} of {ACHIEVEMENTS.length} Badges
              Unlocked
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close achievements"
            className="flex h-10 w-10 items-center justify-center rounded-lg border border-gold-400/30 bg-midnight-800 text-parchment-50 hover:border-gold-300 cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="overflow-y-auto p-6 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          {ACHIEVEMENTS.map((ach) => {
            const unlocked = progress.achievements.includes(ach.id);
            return (
              <div
                key={ach.id}
                className={`rounded-xl border p-4 flex items-start gap-3.5 ${
                  unlocked
                    ? 'border-gold-400/50 bg-midnight-800/80'
                    : 'border-slate-800 bg-midnight-950/70 opacity-70'
                }`}
              >
                <div
                  className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border ${
                    unlocked
                      ? 'border-gold-300/60 bg-midnight-900'
                      : 'border-slate-700 bg-midnight-950'
                  }`}
                >
                  {unlocked ? (
                    <AchievementIcon icon={ach.icon} unlocked={true} />
                  ) : (
                    <Lock className="h-4 w-4 text-slate-500" />
                  )}
                </div>

                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-sm font-bold text-parchment-50 truncate">
                      {ach.title}
                    </h3>
                    {unlocked && (
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" />
                    )}
                  </div>
                  <p className="mt-1 text-xs text-slate-300 leading-relaxed">
                    {ach.description}
                  </p>
                  <p className="mt-2 text-[11px] font-semibold text-gold-300 tabular-nums">
                    +{ach.xpBonus} XP Bonus
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

interface SettingsModalProps {
  progress: PlayerProgress;
  onUpdateName: (name: string) => void;
  onToggleSound: () => void;
  onResetProgress: () => void;
  onClose: () => void;
}

export const SettingsModal: React.FC<SettingsModalProps> = ({
  progress,
  onUpdateName,
  onToggleSound,
  onResetProgress,
  onClose,
}) => {
  const [nameInput, setNameInput] = useState(progress.playerName);
  const [confirmingReset, setConfirmingReset] = useState(false);

  const handleSaveName = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = nameInput.trim();
    if (cleaned.length > 0) {
      onUpdateName(cleaned.slice(0, 24));
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-midnight-950/85 p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="settings-modal-title"
    >
      <div className="quest-panel w-full max-w-md rounded-2xl overflow-hidden">
        <div className="flex items-center justify-between border-b border-gold-400/25 px-6 py-4">
          <h2
            id="settings-modal-title"
            className="text-xl font-bold text-parchment-50"
          >
            Adventurer Settings
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close settings"
            className="flex h-10 w-10 items-center justify-center rounded-lg border border-gold-400/30 bg-midnight-800 text-parchment-50 hover:border-gold-300 cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="p-6 flex flex-col gap-5">
          {/* Adventurer Name */}
          <form onSubmit={handleSaveName} className="flex flex-col gap-2">
            <label
              htmlFor="adventurer-name-input"
              className="text-xs font-bold uppercase tracking-wider text-gold-300"
            >
              Adventurer Name
            </label>
            <div className="flex gap-2">
              <input
                id="adventurer-name-input"
                type="text"
                maxLength={24}
                value={nameInput}
                onChange={(e) => setNameInput(e.target.value)}
                className="min-h-11 flex-1 rounded-xl border border-gold-400/30 bg-midnight-950 px-3.5 text-sm text-parchment-50"
                placeholder="Enter your name"
              />
              <button
                type="submit"
                className="gold-cta min-h-11 rounded-xl px-4 text-sm font-bold cursor-pointer"
              >
                Save
              </button>
            </div>
          </form>

          {/* Sound Toggle */}
          <div className="flex items-center justify-between rounded-xl border border-gold-400/20 bg-midnight-950/75 px-4 py-3">
            <div>
              <p className="text-sm font-semibold text-parchment-50">
                Sound Effects
              </p>
              <p className="text-xs text-slate-400">
                Chimes for spells, puzzles &amp; victories
              </p>
            </div>
            <button
              type="button"
              onClick={onToggleSound}
              aria-pressed={progress.soundEnabled}
              className={`flex min-h-10 items-center gap-2 rounded-lg border px-3.5 text-xs font-bold cursor-pointer ${
                progress.soundEnabled
                  ? 'border-emerald-400/50 bg-forest-900 text-emerald-100'
                  : 'border-slate-600 bg-midnight-900 text-slate-300'
              }`}
            >
              {progress.soundEnabled ? (
                <>
                  <Volume2 className="h-4 w-4" /> On
                </>
              ) : (
                <>
                  <VolumeX className="h-4 w-4" /> Off
                </>
              )}
            </button>
          </div>

          {/* Reset Progress with Confirmation */}
          <div className="border-t border-gold-400/20 pt-5">
            {!confirmingReset ? (
              <button
                type="button"
                onClick={() => setConfirmingReset(true)}
                className="flex min-h-11 w-full items-center justify-center gap-2 rounded-xl border border-rose-500/45 bg-rose-950/60 px-4 py-2.5 text-sm font-semibold text-rose-200 transition hover:bg-rose-900/70 cursor-pointer"
              >
                <Trash2 className="h-4 w-4" />
                <span>Reset All Progress</span>
              </button>
            ) : (
              <div className="rounded-xl border border-rose-400/60 bg-rose-950/80 p-4 flex flex-col gap-3">
                <p className="text-xs font-semibold text-rose-100 leading-relaxed">
                  Are you sure? This clears your XP, stars, unlocked realms, and
                  achievements from this browser.
                </p>
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      onResetProgress();
                      setConfirmingReset(false);
                      onClose();
                    }}
                    className="flex min-h-10 flex-1 items-center justify-center rounded-lg bg-rose-600 px-3 text-xs font-bold text-white hover:bg-rose-500 cursor-pointer"
                  >
                    Yes, Reset Quest
                  </button>
                  <button
                    type="button"
                    onClick={() => setConfirmingReset(false)}
                    className="flex min-h-10 flex-1 items-center justify-center rounded-lg border border-slate-500 bg-midnight-900 px-3 text-xs font-semibold text-parchment-50 cursor-pointer"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
