import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'motion/react';
import { Award } from 'lucide-react';
import { ACHIEVEMENTS } from './data/achievements';
import { getWorldById } from './data/worlds';
import type { PlayerProgress, ScreenId, WorldId } from './types/game';
import {
  completeBossBattle,
  completeChallengeArena,
  completeLesson,
  recordSimulatorRun,
} from './utils/progression';
import { soundFx } from './utils/sound';
import { clearProgress, loadProgress, saveProgress } from './utils/storage';
import { BossArena } from './components/BossArena';
import { ChallengeArena } from './components/ChallengeArena';
import { CodeMagicSimulator } from './components/CodeMagicSimulator';
import { GameHudBar } from './components/GameHudBar';
import { AchievementsModal, SettingsModal } from './components/GameModals';
import { HomeScreen } from './components/HomeScreen';
import { LessonScreen } from './components/LessonScreen';
import { WorldMapScreen } from './components/WorldMapScreen';
import {
  WorldTransitionOverlay,
  type WorldTransitionBanner,
} from './components/WorldTransitionOverlay';

export default function App() {
  const [progress, setProgress] = useState<PlayerProgress>(() => loadProgress());
  const [screen, setScreen] = useState<ScreenId>(() => {
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search);
      if (params.get('autostart') === '1') {
        return 'MAP';
      }
    }
    return 'HOME';
  });
  const [activeWorldId, setActiveWorldId] = useState<WorldId>(
    () => progress.currentWorldId
  );
  const [showAchievements, setShowAchievements] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [toastAchievement, setToastAchievement] = useState<string | null>(null);
  const [worldTransition, setWorldTransition] =
    useState<WorldTransitionBanner | null>(null);
  const transitionTimerRef = useRef<number | null>(null);

  const triggerWorldTransition = useCallback((worldId: WorldId) => {
    const target = getWorldById(worldId);
    if (transitionTimerRef.current !== null) {
      window.clearTimeout(transitionTimerRef.current);
    }
    setWorldTransition({
      id: Date.now(),
      chapterId: target.chapterId,
      kicker:
        target.chapterId === 'chapter-2'
          ? `Entering Endless Forest · World ${target.order}`
          : `Entering Kingdom of Logic · World ${target.order}`,
      title: target.name,
      subtitle: target.topic,
    });
    transitionTimerRef.current = window.setTimeout(() => {
      setWorldTransition(null);
      transitionTimerRef.current = null;
    }, 520);
  }, []);

  useEffect(() => {
    return () => {
      if (transitionTimerRef.current !== null) {
        window.clearTimeout(transitionTimerRef.current);
      }
    };
  }, []);

  // Persist progress & sync sound setting
  useEffect(() => {
    saveProgress(progress);
    soundFx.setEnabled(progress.soundEnabled);
  }, [progress]);

  // Mirror screen state to body dataset for game shell hygiene
  useEffect(() => {
    document.body.dataset.state = screen === 'HOME' ? 'title' : 'playing';
  }, [screen]);

  const notifyAchievements = useCallback((unlockedIds: string[]) => {
    if (unlockedIds.length === 0) return;
    const first = ACHIEVEMENTS.find((a) => a.id === unlockedIds[0]);
    if (!first) return;
    setToastAchievement(first.title);
    window.setTimeout(() => {
      setToastAchievement((curr) => (curr === first.title ? null : curr));
    }, 3600);
  }, []);

  const activeRegion = getWorldById(activeWorldId);

  const handleContinueAdventure = useCallback(() => {
    soundFx.click();
    const targetId = progress.currentWorldId;
    const targetRegion = getWorldById(targetId);
    const wp = progress.worlds[targetId];
    setActiveWorldId(targetId);
    triggerWorldTransition(targetId);
    if (wp.lessonsCompleted.length < targetRegion.lessons.length) {
      setScreen('LESSON');
    } else if (!wp.simulatorTried) {
      setScreen('SIMULATOR');
    } else if (
      targetRegion.challenges.length > 0 &&
      wp.challengesCompleted.length < targetRegion.challenges.length
    ) {
      setScreen('CHALLENGE');
    } else if (targetRegion.isBossWorld) {
      setScreen('BOSS');
    } else {
      setScreen('CHALLENGE');
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [progress.currentWorldId, progress.worlds, triggerWorldTransition]);

  const handleOpenMap = useCallback(() => {
    soundFx.click();
    setScreen('MAP');
  }, []);

  const handleGoHome = useCallback(() => {
    soundFx.click();
    setScreen('HOME');
  }, []);

  const handleToggleSound = useCallback(() => {
    setProgress((prev) => {
      const nextEnabled = !prev.soundEnabled;
      soundFx.setEnabled(nextEnabled);
      if (nextEnabled) soundFx.click();
      return { ...prev, soundEnabled: nextEnabled };
    });
  }, []);

  const handleUpdateName = useCallback((playerName: string) => {
    soundFx.click();
    setProgress((prev) => ({ ...prev, playerName }));
  }, []);

  const handleResetProgress = useCallback(() => {
    const fresh = clearProgress();
    setProgress(fresh);
    setActiveWorldId('world-1');
    setScreen('HOME');
  }, []);

  const handleEnterLesson = useCallback(
    (worldId: WorldId) => {
      soundFx.click();
      if (worldId !== activeWorldId || screen === 'MAP') {
        triggerWorldTransition(worldId);
      }
      setActiveWorldId(worldId);
      setProgress((prev) => ({ ...prev, currentWorldId: worldId }));
      setScreen('LESSON');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    [activeWorldId, screen, triggerWorldTransition]
  );

  const handleEnterSimulator = useCallback(
    (worldId: WorldId) => {
      soundFx.click();
      if (worldId !== activeWorldId || screen === 'MAP') {
        triggerWorldTransition(worldId);
      }
      setActiveWorldId(worldId);
      setProgress((prev) => ({ ...prev, currentWorldId: worldId }));
      setScreen('SIMULATOR');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    [activeWorldId, screen, triggerWorldTransition]
  );

  const handleEnterChallenge = useCallback(
    (worldId: WorldId) => {
      soundFx.click();
      if (worldId !== activeWorldId || screen === 'MAP') {
        triggerWorldTransition(worldId);
      }
      setActiveWorldId(worldId);
      setProgress((prev) => ({ ...prev, currentWorldId: worldId }));
      setScreen('CHALLENGE');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    [activeWorldId, screen, triggerWorldTransition]
  );

  const handleEnterBoss = useCallback(
    (bossWorldId: 'world-5' | 'forest-5' = 'world-5') => {
      soundFx.click();
      triggerWorldTransition(bossWorldId);
      setActiveWorldId(bossWorldId);
      setProgress((prev) => ({ ...prev, currentWorldId: bossWorldId }));
      setScreen('BOSS');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    [triggerWorldTransition]
  );

  const handleCompleteLesson = useCallback(
    (lessonId: string) => {
      setProgress((prev) => {
        const res = completeLesson(prev, activeWorldId, lessonId);
        if (res.newlyUnlocked.length > 0) {
          notifyAchievements(res.newlyUnlocked);
        }
        return res.nextProgress;
      });
    },
    [activeWorldId, notifyAchievements]
  );

  const handleRecordSimulatorRun = useCallback(() => {
    setProgress((prev) => {
      const res = recordSimulatorRun(prev, activeWorldId);
      if (res.newlyUnlocked.length > 0) {
        notifyAchievements(res.newlyUnlocked);
      }
      return res.nextProgress;
    });
  }, [activeWorldId, notifyAchievements]);

  const handleCompleteChallengeArena = useCallback(
    (challengeIds: string[], heartsRemaining: number, totalXp: number) => {
      const res = completeChallengeArena(
        progress,
        activeWorldId,
        challengeIds,
        heartsRemaining,
        totalXp
      );
      setProgress(res.nextProgress);
      if (res.newlyUnlocked.length > 0) {
        notifyAchievements(res.newlyUnlocked);
      }
      return { stars: res.stars, unlockedNext: res.unlockedNext };
    },
    [progress, activeWorldId, notifyAchievements]
  );

  const handleDefeatBoss = useCallback(
    (mistakes: number) => {
      const bossWorldId: 'world-5' | 'forest-5' =
        activeWorldId === 'forest-5' ? 'forest-5' : 'world-5';
      const res = completeBossBattle(progress, mistakes, bossWorldId);
      setProgress(res.nextProgress);
      if (res.newlyUnlocked.length > 0) {
        notifyAchievements(res.newlyUnlocked);
      }
      return { stars: res.stars };
    },
    [progress, activeWorldId, notifyAchievements]
  );

  const regionHudLabel =
    screen === 'MAP'
      ? 'Realm World Map'
      : `${activeRegion.chapterId === 'chapter-2' ? 'Ch. 2 · ' : ''}World ${
          activeRegion.order
        }: ${activeRegion.name}`;

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-midnight-950 text-parchment-50">
        <AnimatePresence mode="wait">
          {screen === 'HOME' ? (
            <motion.div
              key="screen-home"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0, scale: 0.99 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            >
              <HomeScreen
                progress={progress}
                onContinueAdventure={handleContinueAdventure}
                onOpenMap={handleOpenMap}
                onOpenAchievements={() => {
                  soundFx.click();
                  setShowAchievements(true);
                }}
                onOpenSettings={() => {
                  soundFx.click();
                  setShowSettings(true);
                }}
                onToggleSound={handleToggleSound}
              />
            </motion.div>
          ) : (
            <motion.div
              key="screen-shell"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="min-h-screen flex flex-col"
            >
              <GameHudBar
                progress={progress}
                screen={screen}
                regionLabel={regionHudLabel}
                onGoHome={handleGoHome}
                onGoMap={handleOpenMap}
                onOpenAchievements={() => {
                  soundFx.click();
                  setShowAchievements(true);
                }}
                onOpenSettings={() => {
                  soundFx.click();
                  setShowSettings(true);
                }}
                onToggleSound={handleToggleSound}
              />

              <main className="flex-1">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={`${screen}-${screen === 'MAP' ? 'map' : activeRegion.id}`}
                    initial={{ opacity: 0, y: 10, scale: 0.995 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -8, scale: 0.995 }}
                    transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                  >
                    {screen === 'MAP' && (
                      <WorldMapScreen
                        progress={progress}
                        onEnterLesson={handleEnterLesson}
                        onEnterSimulator={handleEnterSimulator}
                        onEnterChallenge={handleEnterChallenge}
                        onEnterBoss={handleEnterBoss}
                      />
                    )}

                    {screen === 'LESSON' && (
                      <LessonScreen
                        key={activeRegion.id}
                        region={activeRegion}
                        completedLessonIds={
                          progress.worlds[activeRegion.id].lessonsCompleted
                        }
                        onCompleteLesson={handleCompleteLesson}
                        onTryIt={() => handleEnterSimulator(activeRegion.id)}
                        onContinueToArena={() =>
                          activeRegion.challenges.length > 0
                            ? handleEnterChallenge(activeRegion.id)
                            : handleEnterBoss(
                                activeRegion.id === 'forest-5' ? 'forest-5' : 'world-5'
                              )
                        }
                      />
                    )}

                    {screen === 'SIMULATOR' && (
                      <CodeMagicSimulator
                        region={activeRegion}
                        onRecordRun={handleRecordSimulatorRun}
                        onNextToArena={() =>
                          activeRegion.challenges.length > 0
                            ? handleEnterChallenge(activeRegion.id)
                            : handleEnterBoss(
                                activeRegion.id === 'forest-5' ? 'forest-5' : 'world-5'
                              )
                        }
                      />
                    )}

                    {screen === 'CHALLENGE' && (
                      <ChallengeArena
                        region={activeRegion}
                        onCompleteArena={handleCompleteChallengeArena}
                        onReturnToMap={handleOpenMap}
                        onOpenNextWorld={(nextId) => handleEnterLesson(nextId)}
                        onBackToLesson={() => handleEnterLesson(activeRegion.id)}
                        onEnterBoss={
                          activeRegion.isBossWorld
                            ? () =>
                                handleEnterBoss(
                                  activeRegion.id === 'forest-5' ? 'forest-5' : 'world-5'
                                )
                            : undefined
                        }
                      />
                    )}

                    {screen === 'BOSS' && (
                      <BossArena
                        worldId={activeWorldId === 'forest-5' ? 'forest-5' : 'world-5'}
                        playerName={progress.playerName}
                        onDefeatBoss={handleDefeatBoss}
                        onReturnToMap={handleOpenMap}
                        onReturnHome={handleGoHome}
                        onEnterChapter2={() => handleEnterLesson('forest-1')}
                      />
                    )}
                  </motion.div>
                </AnimatePresence>
              </main>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Short World / Realm Portal Transition */}
        <WorldTransitionOverlay transition={worldTransition} />

        {/* Achievement Unlock Toast */}
        {toastAchievement && (
          <div
            role="status"
            aria-live="polite"
            className="fixed top-18 right-5 z-50 flex items-center gap-3 rounded-xl border border-gold-300 bg-midnight-900 px-4 py-3 shadow-2xl animate-victory-rise"
          >
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-gold-500/20 text-gold-300">
              <Award className="h-5 w-5" />
            </div>
            <div>
              <p className="text-[11px] font-bold uppercase tracking-wider text-gold-300">
                Achievement Unlocked
              </p>
              <p className="text-sm font-bold text-parchment-50">
                {toastAchievement}
              </p>
            </div>
          </div>
        )}

        {showAchievements && (
          <AchievementsModal
            progress={progress}
            onClose={() => setShowAchievements(false)}
          />
        )}

        {showSettings && (
          <SettingsModal
            progress={progress}
            onUpdateName={handleUpdateName}
            onToggleSound={handleToggleSound}
            onResetProgress={handleResetProgress}
            onClose={() => setShowSettings(false)}
          />
        )}
      </div>
    </MotionConfig>
  );
}
