import React from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Compass, Sparkles, Trees } from 'lucide-react';
import type { ChapterId } from '../types/game';

export interface WorldTransitionBanner {
  id: number;
  chapterId: ChapterId;
  kicker: string;
  title: string;
  subtitle: string;
}

interface WorldTransitionOverlayProps {
  transition: WorldTransitionBanner | null;
}

export const WorldTransitionOverlay: React.FC<WorldTransitionOverlayProps> = ({
  transition,
}) => {
  return (
    <AnimatePresence>
      {transition && (
        <motion.div
          key={transition.id}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-40 flex items-center justify-center overflow-hidden bg-midnight-950/75 backdrop-blur-[3px]"
        >
          {/* Radial portal glow sweep */}
          <motion.div
            initial={{ scale: 0.55, opacity: 0 }}
            animate={{ scale: 1.25, opacity: 0.9 }}
            exit={{ scale: 1.45, opacity: 0 }}
            transition={{ duration: 0.48, ease: [0.16, 1, 0.3, 1] }}
            className="absolute h-80 w-80 rounded-full"
            style={{
              background:
                transition.chapterId === 'chapter-2'
                  ? 'radial-gradient(circle, rgba(52,211,153,0.28) 0%, rgba(229,183,77,0.14) 45%, rgba(8,14,29,0) 72%)'
                  : 'radial-gradient(circle, rgba(245,210,122,0.28) 0%, rgba(56,189,248,0.14) 45%, rgba(8,14,29,0) 72%)',
            }}
          />

          {/* Center portal emblem & world banner */}
          <motion.div
            initial={{ opacity: 0, y: 14, scale: 0.92 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 1.03 }}
            transition={{ duration: 0.26, ease: [0.16, 1, 0.3, 1] }}
            className="relative mx-4 flex flex-col items-center rounded-2xl border border-gold-300/45 bg-midnight-900/95 px-7 py-5 text-center shadow-[0_24px_60px_rgba(4,8,18,0.85)]"
          >
            <div className="relative flex h-14 w-14 items-center justify-center">
              <motion.div
                initial={{ rotate: 0, scale: 0.85 }}
                animate={{ rotate: 180, scale: 1 }}
                transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
                className={`absolute inset-0 rounded-full border-2 border-dashed ${
                  transition.chapterId === 'chapter-2'
                    ? 'border-emerald-400/65'
                    : 'border-gold-300/65'
                }`}
              />
              <div
                className={`flex h-10 w-10 items-center justify-center rounded-full border ${
                  transition.chapterId === 'chapter-2'
                    ? 'border-emerald-300/60 bg-forest-900/90 text-emerald-300'
                    : 'border-gold-300/60 bg-midnight-950 text-gold-300'
                }`}
              >
                {transition.chapterId === 'chapter-2' ? (
                  <Trees className="h-5 w-5" />
                ) : (
                  <Compass className="h-5 w-5" />
                )}
              </div>
            </div>

            <p className="mt-3 flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-widest text-gold-300">
              <Sparkles className="h-3 w-3" />
              <span>{transition.kicker}</span>
            </p>
            <h2 className="mt-1 text-xl sm:text-2xl font-extrabold text-parchment-50">
              {transition.title}
            </h2>
            <p className="mt-0.5 text-xs text-slate-300">{transition.subtitle}</p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
