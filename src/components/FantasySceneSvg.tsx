import React from 'react';
import type { SimLoopInfo, SimScenarioId, VarValue } from '../types/game';

interface FantasySceneSvgProps {
  sceneKind: SimScenarioId;
  sceneState: string;
  isComplete: boolean;
  isStepping?: boolean;
  loopInfo?: SimLoopInfo;
  outputCount?: number;
  variables?: Record<string, VarValue>;
}

export const FantasySceneSvg: React.FC<FantasySceneSvgProps> = ({
  sceneKind,
  sceneState,
  isComplete,
  isStepping = false,
  loopInfo,
  outputCount = 0,
  variables = {},
}) => {
  if (sceneKind === 'gate') {
    const isOpen = isComplete && sceneState === 'gate-open';
    return (
      <svg
        viewBox="0 0 460 175"
        className="w-full h-auto rounded-xl border border-gold-400/25 bg-midnight-950"
        role="img"
        aria-label={isOpen ? 'Ancient gate standing open with golden light' : 'Ancient gate currently closed'}
      >
        <defs>
          <radialGradient id="gateGlow" cx="50%" cy="65%" r="55%">
            <stop offset="0%" stopColor="#fde68a" stopOpacity={isOpen ? '0.88' : '0.12'} />
            <stop offset="100%" stopColor="#0d162a" stopOpacity="0" />
          </radialGradient>
        </defs>
        <rect width="460" height="175" fill="#0b1326" />
        <circle cx="48" cy="28" r="1.5" fill="#f5d27a" />
        <circle cx="115" cy="18" r="1.2" fill="#e2e8f0" />
        <circle cx="385" cy="24" r="1.6" fill="#f5d27a" />
        <circle cx="425" cy="42" r="1.1" fill="#e2e8f0" />

        <rect x="30" y="34" width="400" height="122" fill="#1e293b" stroke="#475569" strokeWidth="2" />
        <rect x="24" y="22" width="52" height="134" fill="#26344a" stroke="#64748b" strokeWidth="2" />
        <rect x="384" y="22" width="52" height="134" fill="#26344a" stroke="#64748b" strokeWidth="2" />

        <path d="M 165 156 L 165 82 A 65 65 0 0 1 295 82 L 295 156 Z" fill="#090d1a" />
        <path d="M 165 156 L 165 82 A 65 65 0 0 1 295 82 L 295 156 Z" fill="url(#gateGlow)" />

        <g
          style={{
            transform: isOpen ? 'translateX(-46px)' : 'translateX(0px)',
            transition: 'transform 480ms cubic-bezier(0.16, 1, 0.3, 1)',
          }}
        >
          <rect x="168" y="60" width="61" height="96" fill="#3b281c" stroke="#c89328" strokeWidth="2" />
          <line x1="188" y1="64" x2="188" y2="154" stroke="#64748b" strokeWidth="2" />
          <line x1="208" y1="64" x2="208" y2="154" stroke="#64748b" strokeWidth="2" />
          <circle cx="220" cy="112" r="4" fill="#f5d27a" />
        </g>
        <g
          style={{
            transform: isOpen ? 'translateX(46px)' : 'translateX(0px)',
            transition: 'transform 480ms cubic-bezier(0.16, 1, 0.3, 1)',
          }}
        >
          <rect x="231" y="60" width="61" height="96" fill="#3b281c" stroke="#c89328" strokeWidth="2" />
          <line x1="251" y1="64" x2="251" y2="154" stroke="#64748b" strokeWidth="2" />
          <line x1="271" y1="64" x2="271" y2="154" stroke="#64748b" strokeWidth="2" />
          <circle cx="240" cy="112" r="4" fill="#f5d27a" />
        </g>

        <path
          d="M 165 156 L 165 82 A 65 65 0 0 1 295 82 L 295 156"
          fill="none"
          stroke={isOpen ? '#f5d27a' : '#94a3b8'}
          strokeWidth="6"
        />

        <rect x="0" y="156" width="460" height="19" fill="#0f2920" />
        <text x="230" y="169" textAnchor="middle" fill={isOpen ? '#a7f3d0' : '#fcd34d'} fontSize="11" fontWeight="700">
          {isComplete
            ? isOpen
              ? 'GATE UNLOCKED — PASSAGE OPEN'
              : 'GATE LOCKED — SEARCH FOR KEY'
            : isStepping
            ? 'EVALUATING CONDITION...'
            : 'PRESS STEP OR RUN TO TEST THE SPELL'}
        </text>
      </svg>
    );
  }

  if (sceneKind === 'forest') {
    const mode = isComplete ? sceneState : 'idle';
    return (
      <svg viewBox="0 0 460 175" className="w-full h-auto rounded-xl border border-gold-400/25 bg-midnight-950" role="img" aria-label="Enchanted forest branching trails">
        <rect width="460" height="175" fill="#091d17" />
        <circle cx="395" cy="34" r="16" fill="#fef3c7" opacity="0.85" />
        <polygon points="45,148 70,58 95,148" fill="#133d2f" />
        <polygon points="100,148 130,42 160,148" fill="#18523e" />
        <polygon points="310,148 340,48 370,148" fill="#133d2f" />
        <polygon points="370,148 405,60 440,148" fill="#18523e" />

        <path
          d="M 230 156 Q 210 110 115 88"
          fill="none"
          stroke={mode === 'forest-shortcut' ? '#34d399' : '#334155'}
          strokeWidth={mode === 'forest-shortcut' ? '7' : '4'}
          strokeLinecap="round"
        />
        <path
          d="M 230 156 L 230 72"
          fill="none"
          stroke={mode === 'forest-lantern' ? '#f5d27a' : '#334155'}
          strokeWidth={mode === 'forest-lantern' ? '7' : '4'}
          strokeLinecap="round"
        />
        <path
          d="M 230 156 Q 260 118 350 112"
          fill="none"
          stroke={mode === 'forest-camp' ? '#fb923c' : '#334155'}
          strokeWidth={mode === 'forest-camp' ? '7' : '4'}
          strokeLinecap="round"
        />

        <text x="112" y="76" textAnchor="middle" fill={mode === 'forest-shortcut' ? '#6ee7b7' : '#94a3b8'} fontSize="11" fontWeight="700">Secret Trail (if)</text>
        <text x="230" y="60" textAnchor="middle" fill={mode === 'forest-lantern' ? '#fde68a' : '#94a3b8'} fontSize="11" fontWeight="700">Moonlit Path (elif)</text>
        <text x="352" y="100" textAnchor="middle" fill={mode === 'forest-camp' ? '#fdba74' : '#94a3b8'} fontSize="11" fontWeight="700">Campfire (else)</text>
        <rect x="0" y="156" width="460" height="19" fill="#071510" />
        <text x="230" y="169" textAnchor="middle" fill="#f5d27a" fontSize="11" fontWeight="700">
          {mode === 'forest-shortcut'
            ? 'SECRET TRAIL SELECTED'
            : mode === 'forest-lantern'
            ? 'MOONLIT PATH LIT BY LANTERN'
            : mode === 'forest-camp'
            ? 'CAMPING SAFELY UNTIL DAWN'
            : 'ADJUST VARIABLES & RUN TO CHOOSE YOUR TRAIL'}
        </text>
      </svg>
    );
  }

  if (sceneKind === 'dungeon') {
    const mode = isComplete ? sceneState : 'idle';
    const open = mode === 'dungeon-open';
    const partial = mode === 'dungeon-partial';
    return (
      <svg viewBox="0 0 460 175" className="w-full h-auto rounded-xl border border-gold-400/25 bg-midnight-950" role="img" aria-label="Dungeon twin-rune stone vault">
        <rect width="460" height="175" fill="#111626" />
        <rect x="130" y="24" width="200" height="126" rx="14" fill="#1e293b" stroke={open ? '#34d399' : partial ? '#f5d27a' : '#475569'} strokeWidth="3" />
        <polygon points="182,66 198,86 182,106 166,86" fill={open || partial ? '#f43f5e' : '#334155'} stroke="#fda4af" strokeWidth="1.5" />
        <polygon points="278,66 294,86 278,106 262,86" fill={open ? '#38bdf8' : '#334155'} stroke="#7dd3fc" strokeWidth="1.5" />
        <circle cx="230" cy="86" r="18" fill={open ? '#059669' : '#0f172a'} stroke={open ? '#a7f3d0' : '#c89328'} strokeWidth="2.5" />
        <text x="230" y="90" textAnchor="middle" fill="#ffffff" fontSize="11" fontWeight="700">
          {open ? 'OPEN' : 'LOCK'}
        </text>
        <rect x="0" y="156" width="460" height="19" fill="#090d1a" />
        <text x="230" y="169" textAnchor="middle" fill={open ? '#6ee7b7' : '#f5d27a'} fontSize="11" fontWeight="700">
          {open
            ? 'TWIN RUNES ALIGNED — VAULT UNLOCKED'
            : partial
            ? 'PARTIAL CHARGE — CHECK BOTH GEMS & TRAP'
            : mode === 'dungeon-sealed'
            ? 'VAULT SEALED — NO GEMS DETECTED'
            : 'TEST AND / OR / NOT CONDITIONS'}
        </text>
      </svg>
    );
  }

  if (sceneKind === 'tower') {
    const mode = isComplete ? sceneState : 'idle';
    const open = mode === 'tower-open';
    const charge = mode === 'tower-charge';
    return (
      <svg viewBox="0 0 460 175" className="w-full h-auto rounded-xl border border-gold-400/25 bg-midnight-950" role="img" aria-label="Floating arcane tower nested barriers">
        <rect width="460" height="175" fill="#0d152c" />
        <ellipse cx="230" cy="86" rx="140" ry="56" fill="none" stroke={open || charge ? '#34d399' : '#f59e0b'} strokeWidth="3" strokeDasharray={open || charge ? '0' : '8 6'} />
        <ellipse cx="230" cy="86" rx="84" ry="38" fill="none" stroke={open ? '#34d399' : charge ? '#f59e0b' : '#475569'} strokeWidth="3" />
        <polygon points="230,36 254,72 206,72" fill="#e5b74d" />
        <rect x="210" y="72" width="40" height="58" fill="#1e293b" stroke="#f5d27a" strokeWidth="2" />
        <rect x="223" y="102" width="14" height="28" rx="7" fill={open ? '#fde68a' : '#0f172a'} />
        <text x="108" y="34" fill="#cbd5e1" fontSize="10.5" fontWeight="700">Outer Gate</text>
        <text x="330" y="34" fill="#cbd5e1" fontSize="10.5" fontWeight="700">Inner Seal</text>
        <rect x="0" y="156" width="460" height="19" fill="#080e1d" />
        <text x="230" y="169" textAnchor="middle" fill={open ? '#6ee7b7' : '#f5d27a'} fontSize="11" fontWeight="700">
          {open
            ? 'BOTH SECURITY LAYERS PASSED — ENTER TOWER'
            : charge
            ? 'OUTER PASSED · INNER NEEDS RUNE LEVEL >= 3'
            : mode === 'tower-blocked'
            ? 'OUTER GATE BLOCKED — INNER IF SKIPPED'
            : 'TRACE OUTER & INNER NESTED IF LAYERS'}
        </text>
      </svg>
    );
  }

  if (sceneKind === 'citadel') {
    const restored = isComplete && sceneState === 'citadel-restored';
    return (
      <svg viewBox="0 0 460 175" className="w-full h-auto rounded-xl border border-gold-400/25 bg-midnight-950" role="img" aria-label="Crystal of Decisions pedestal">
        <rect width="460" height="175" fill="#091024" />
        <circle cx="230" cy="78" r={restored ? '58' : '28'} fill={restored ? 'rgba(245,210,122,0.22)' : 'rgba(56,189,248,0.1)'} />
        <polygon
          points="230,22 256,74 230,118 204,74"
          fill={restored ? '#38bdf8' : '#1e293b'}
          stroke={restored ? '#fae099' : '#64748b'}
          strokeWidth="2.8"
        />
        <rect x="176" y="122" width="108" height="26" rx="6" fill="#26344a" stroke="#c89328" strokeWidth="2" />
        <rect x="0" y="156" width="460" height="19" fill="#060b18" />
        <text x="230" y="169" textAnchor="middle" fill={restored ? '#6ee7b7' : '#f5d27a'} fontSize="11" fontWeight="700">
          {restored
            ? 'CRYSTAL PEDESTAL IGNITED — READY FOR BOSS!'
            : isComplete
            ? 'ADJUST SHARDS, SHIELD & MIST TO IGNITE'
            : 'TEST COMBINED CITADEL LOGIC'}
        </text>
      </svg>
    );
  }

  // ==========================================================
  // CHAPTER 2 LOOP SCENES
  // ==========================================================

  if (sceneKind === 'loop_path') {
    const isString = String(variables.sequence_kind ?? variables.sequence) === 'string' || String(variables.sequence) === '"LOOP"';
    const labels = isString ? ['L', 'O', 'O', 'P'] : ['Oak', 'Moss', 'Fern'];
    const litCount = isComplete ? labels.length : Math.min(labels.length, outputCount);
    const spacing = 460 / (labels.length + 1);

    return (
      <svg viewBox="0 0 460 175" className="w-full h-auto rounded-xl border border-gold-400/25 bg-midnight-950" role="img" aria-label="Enchanted forest lanterns lighting step by step">
        <rect width="460" height="175" fill="#071a14" />
        {/* Forest path */}
        <path d="M 20 135 Q 230 112 440 135" fill="none" stroke="#1e3a2f" strokeWidth="18" strokeLinecap="round" />
        <path
          d="M 20 135 Q 230 112 440 135"
          fill="none"
          stroke={litCount === labels.length ? '#34d399' : '#334155'}
          strokeWidth="3"
          strokeDasharray="6 6"
        />

        {labels.map((lbl, idx) => {
          const cx = spacing * (idx + 1);
          const lit = idx < litCount;
          const active = loopInfo && loopInfo.iteration === idx + 1 && !isComplete;
          return (
            <g key={`${lbl}-${idx}`}>
              <line x1={cx} y1="128" x2={cx} y2="66" stroke="#64748b" strokeWidth="3" />
              <circle
                cx={cx}
                cy="62"
                r={active ? '26' : lit ? '22' : '14'}
                fill={lit ? 'rgba(251, 191, 36, 0.25)' : 'rgba(30, 41, 59, 0.4)'}
              />
              <rect
                x={cx - 14}
                y="46"
                width="28"
                height="32"
                rx="6"
                fill={lit ? '#fbbf24' : '#1e293b'}
                stroke={active ? '#fde68a' : lit ? '#f59e0b' : '#475569'}
                strokeWidth={active ? '3' : '2'}
              />
              <text
                x={cx}
                y="102"
                textAnchor="middle"
                fill={lit ? '#fde68a' : '#94a3b8'}
                fontSize="11.5"
                fontFamily="IBM Plex Mono"
                fontWeight="700"
              >
                {lbl}
              </text>
            </g>
          );
        })}

        <rect x="0" y="156" width="460" height="19" fill="#05110d" />
        <text x="230" y="169" textAnchor="middle" fill={isComplete ? '#6ee7b7' : '#f5d27a'} fontSize="11" fontWeight="700">
          {isComplete
            ? `ALL ${labels.length} LANTERNS LIT — PATH COMPLETE!`
            : loopInfo
            ? `ITERATION ${loopInfo.iteration} OF ${labels.length} · LIGHTING "${labels[loopInfo.iteration - 1] ?? ''}"`
            : 'PRESS STEP OR RUN TO ITERATE WITH FOR'}
        </text>
      </svg>
    );
  }

  if (sceneKind === 'loop_range') {
    const start = Number(variables.start ?? 1);
    const stop = Number(variables.stop ?? 5);
    const step = Math.max(1, Number(variables.step ?? variables.step_size ?? 1));
    const seq: number[] = [];
    for (let n = start; n < stop && seq.length < 7; n += step) {
      seq.push(n);
    }
    const activeIter = loopInfo?.iteration ?? 0;

    return (
      <svg viewBox="0 0 460 175" className="w-full h-auto rounded-xl border border-gold-400/25 bg-midnight-950" role="img" aria-label="Stepping stones across the River of Numbers">
        <rect width="460" height="175" fill="#081a26" />
        {/* River */}
        <path d="M 0 65 Q 115 48 230 65 T 460 65 L 460 132 Q 345 148 230 132 T 0 132 Z" fill="#0c324a" />
        <text x="230" y="30" textAnchor="middle" fill="#93c5fd" fontSize="11.5" fontFamily="IBM Plex Mono" fontWeight="700">
          range({start}, {stop}, {step}) → {seq.length} {seq.length === 1 ? 'stone' : 'stones'} (stop = {stop} excluded)
        </text>

        {seq.length === 0 ? (
          <g>
            <rect x="95" y="74" width="270" height="44" rx="10" fill="#2c1d0d" stroke="#fbbf24" strokeWidth="2" />
            <text x="230" y="100" textAnchor="middle" fill="#fde68a" fontSize="12" fontWeight="700">
              Empty range! start ({start}) &gt;= stop ({stop})
            </text>
          </g>
        ) : (
          seq.map((val, idx) => {
            const spacing = 380 / Math.max(1, seq.length);
            const cx = 40 + spacing * idx + spacing / 2;
            const lit = isComplete || idx < outputCount;
            const current = !isComplete && activeIter === idx + 1;
            return (
              <g key={val}>
                <ellipse
                  cx={cx}
                  cy="98"
                  rx="24"
                  ry="18"
                  fill={lit ? '#059669' : '#1e293b'}
                  stroke={current ? '#fde68a' : lit ? '#6ee7b7' : '#64748b'}
                  strokeWidth={current ? '3' : '2'}
                />
                <text
                  x={cx}
                  y="102"
                  textAnchor="middle"
                  fill="#ffffff"
                  fontSize="13"
                  fontFamily="IBM Plex Mono"
                  fontWeight="700"
                >
                  {val}
                </text>
              </g>
            );
          })
        )}

        <rect x="0" y="156" width="460" height="19" fill="#06121c" />
        <text x="230" y="169" textAnchor="middle" fill={seq.length === 0 ? '#fca5a5' : isComplete ? '#6ee7b7' : '#f5d27a'} fontSize="11" fontWeight="700">
          {seq.length === 0
            ? '0 ITERATIONS — LOOP BODY SKIPPED'
            : isComplete
            ? `CROSSED RIVER IN ${seq.length} ITERATIONS`
            : loopInfo && loopInfo.iteration > 0
            ? `ITERATION ${loopInfo.iteration} OF ${seq.length} · stone = ${seq[loopInfo.iteration - 1]}`
            : 'ADJUST START, STOP, STEP & RUN'}
        </text>
      </svg>
    );
  }

  if (sceneKind === 'loop_while') {
    const energy = Number(variables.energy ?? 3);
    const drain = Number(variables.drain ?? 1);
    const isInf = isComplete && sceneState === 'while-infinite';
    const doneClean = isComplete && !isInf;

    return (
      <svg viewBox="0 0 460 175" className="w-full h-auto rounded-xl border border-gold-400/25 bg-midnight-950" role="img" aria-label="Eternal cycle while-loop rune ring">
        <rect width="460" height="175" fill="#0e1624" />
        <circle
          cx="230"
          cy="82"
          r="52"
          fill="none"
          stroke={isInf ? '#f43f5e' : doneClean ? '#34d399' : '#e5b74d'}
          strokeWidth="5"
          strokeDasharray={isInf ? '10 6' : '0'}
        />
        <circle cx="230" cy="82" r="34" fill={isInf ? '#3b0d18' : doneClean ? '#0c2c22' : '#16233f'} stroke="#64748b" strokeWidth="1.5" />
        <text x="230" y="77" textAnchor="middle" fill="#fbf6ea" fontSize="12" fontFamily="IBM Plex Mono" fontWeight="700">
          energy: {energy}
        </text>
        <text x="230" y="96" textAnchor="middle" fill={drain === 0 ? '#fda4af' : '#93c5fd'} fontSize="11" fontFamily="IBM Plex Mono">
          drain: {drain}
        </text>
        <text x="72" y="84" textAnchor="middle" fill="#cbd5e1" fontSize="11" fontWeight="700">
          Pass #{loopInfo?.iteration ?? 0}
        </text>
        <text x="388" y="84" textAnchor="middle" fill={energy > 0 ? '#fde68a' : '#6ee7b7'} fontSize="11" fontWeight="700">
          {energy > 0 ? 'energy > 0: True' : 'energy > 0: False'}
        </text>
        <rect x="0" y="156" width="460" height="19" fill="#070d16" />
        <text x="230" y="169" textAnchor="middle" fill={isInf ? '#fda4af' : doneClean ? '#6ee7b7' : '#f5d27a'} fontSize="11" fontWeight="700">
          {isInf
            ? 'INFINITE LOOP HALTED — UPDATE energy INSIDE LOOP!'
            : doneClean
            ? 'CYCLE TERMINATED SAFELY WHEN energy <= 0'
            : 'WATCH CONDITION CHECKS & VARIABLE UPDATES'}
        </text>
      </svg>
    );
  }

  if (sceneKind === 'loop_nested') {
    const outerRings = Number(variables.outer_rings ?? 2);
    const innerRunes = Number(variables.inner_runes ?? 3);
    const curOuter = loopInfo?.outerIteration ?? 0;
    const curInner = loopInfo?.innerIteration ?? 0;

    return (
      <svg viewBox="0 0 460 175" className="w-full h-auto rounded-xl border border-gold-400/25 bg-midnight-950" role="img" aria-label="Twin circles nested loops grid">
        <rect width="460" height="175" fill="#0c1528" />
        {Array.from({ length: outerRings }).map((_, rIdx) => {
          const ringNum = rIdx + 1;
          const rowY = 30 + rIdx * 40;
          const rowActive = !isComplete && curOuter === ringNum;
          return (
            <g key={ringNum}>
              <rect
                x="28"
                y={rowY - 12}
                width="404"
                height="32"
                rx="8"
                fill={rowActive ? 'rgba(245, 210, 122, 0.14)' : 'rgba(15, 23, 42, 0.75)'}
                stroke={rowActive ? '#f5d27a' : '#334155'}
                strokeWidth="1.5"
              />
              <text x="42" y={rowY + 8} fill="#f5d27a" fontSize="11.5" fontFamily="IBM Plex Mono" fontWeight="700">
                Ring {ringNum}
              </text>
              {Array.from({ length: innerRunes }).map((__, sIdx) => {
                const runeNum = sIdx + 1;
                const cellX = 128 + sIdx * 96;
                const doneCell =
                  isComplete ||
                  ringNum < curOuter ||
                  (ringNum === curOuter && runeNum <= curInner);
                const currentCell =
                  !isComplete && ringNum === curOuter && runeNum === curInner;
                return (
                  <g key={runeNum}>
                    <rect
                      x={cellX}
                      y={rowY - 7}
                      width="78"
                      height="22"
                      rx="6"
                      fill={doneCell ? '#059669' : '#1e293b'}
                      stroke={currentCell ? '#fde68a' : doneCell ? '#6ee7b7' : '#475569'}
                      strokeWidth={currentCell ? '2.5' : '1.5'}
                    />
                    <text x={cellX + 39} y={rowY + 8} textAnchor="middle" fill="#ffffff" fontSize="10.5" fontFamily="IBM Plex Mono" fontWeight="700">
                      R{ringNum}-S{runeNum}
                    </text>
                  </g>
                );
              })}
            </g>
          );
        })}
        <rect x="0" y="156" width="460" height="19" fill="#060c18" />
        <text x="230" y="169" textAnchor="middle" fill={isComplete ? '#6ee7b7' : '#f5d27a'} fontSize="11" fontWeight="700">
          {isComplete
            ? `${outerRings} × ${innerRunes} = ${outerRings * innerRunes} TOTAL INNER EXECUTIONS`
            : loopInfo
            ? `OUTER ${curOuter}/${outerRings} · INNER ${curInner}/${innerRunes}`
            : 'INNER LOOP FINISHES COMPLETELY PER OUTER TURN'}
        </text>
      </svg>
    );
  }

  // loop_guardian (Spirit Tree)
  const waves = Number(variables.waves ?? 4);
  const shield = Number(variables.shield ?? 0);
  const charged = isComplete && shield > 0;
  return (
    <svg viewBox="0 0 460 175" className="w-full h-auto rounded-xl border border-gold-400/25 bg-midnight-950" role="img" aria-label="Spirit Tree shield charging with loops">
      <rect width="460" height="175" fill="#081915" />
      <circle cx="230" cy="70" r={charged ? '56' : '32'} fill={charged ? 'rgba(52, 211, 153, 0.25)' : 'rgba(245, 210, 122, 0.12)'} />
      <rect x="216" y="78" width="28" height="68" rx="4" fill="#4b3423" />
      <circle cx="230" cy="60" r="36" fill={charged ? '#10b981' : '#18523e'} stroke={charged ? '#a7f3d0' : '#c89328'} strokeWidth="2.5" />
      <text x="230" y="64" textAnchor="middle" fill="#ffffff" fontSize="13" fontFamily="IBM Plex Mono" fontWeight="700">
        shield: {shield}
      </text>
      <text x="230" y="82" textAnchor="middle" fill="#fde68a" fontSize="10.5" fontFamily="IBM Plex Mono">
        waves: 1..{waves}
      </text>
      <rect x="0" y="156" width="460" height="19" fill="#05110d" />
      <text x="230" y="169" textAnchor="middle" fill={charged ? '#6ee7b7' : '#f5d27a'} fontSize="11" fontWeight="700">
        {charged
          ? `SPIRIT TREE SHIELD CHARGED TO ${shield}!`
          : 'TRACE FOR + IF COMBINED LOGIC'}
      </text>
    </svg>
  );
};
