import React, { useEffect, useRef } from 'react';
import { useApp } from '../context/AppContext';
import { applyAtmosphereVars, getSanctuaryPrefs } from '../utils/sanctuaryEffects';

interface ParticleSpec {
  id: number;
  leftPercent: number;
  topPercent?: number;
  delaySec: number;
  durationSec: number;
  scale: number;
  color: string;
  driftVariant: 'a' | 'b' | 'c';
}

/* ── Theme 1 · Aurora Dawn: falling stardust motes ── */
const STARDUST: ParticleSpec[] = [
  { id: 1, leftPercent: 7, delaySec: 0, durationSec: 12, scale: 1.0, color: '#7C5CFF', driftVariant: 'a' },
  { id: 2, leftPercent: 16, delaySec: -4, durationSec: 14.5, scale: 0.75, color: '#2DD4BF', driftVariant: 'b' },
  { id: 3, leftPercent: 27, delaySec: -8, durationSec: 13, scale: 1.15, color: '#F472B6', driftVariant: 'c' },
  { id: 4, leftPercent: 38, delaySec: -2, durationSec: 15.5, scale: 0.68, color: '#A78BFA', driftVariant: 'a' },
  { id: 5, leftPercent: 49, delaySec: -10, durationSec: 12.5, scale: 0.95, color: '#22D3EE', driftVariant: 'b' },
  { id: 6, leftPercent: 60, delaySec: -5.5, durationSec: 14, scale: 0.8, color: '#C084FC', driftVariant: 'c' },
  { id: 7, leftPercent: 71, delaySec: -12, durationSec: 16, scale: 1.05, color: '#5EEAD4', driftVariant: 'a' },
  { id: 8, leftPercent: 82, delaySec: -3, durationSec: 13.5, scale: 0.72, color: '#F0ABFC', driftVariant: 'b' },
  { id: 9, leftPercent: 91, delaySec: -7, durationSec: 15, scale: 0.9, color: '#818CF8', driftVariant: 'c' },
  { id: 10, leftPercent: 22, delaySec: -11, durationSec: 17, scale: 0.6, color: '#2DD4BF', driftVariant: 'a' },
  { id: 11, leftPercent: 55, delaySec: -9, durationSec: 14, scale: 0.85, color: '#E879F9', driftVariant: 'b' },
  { id: 12, leftPercent: 96, delaySec: -6, durationSec: 13, scale: 0.7, color: '#7C5CFF', driftVariant: 'c' },
];

/* ── Theme 2 · Blossom Dusk: drifting petals & honey motes ── */
const PETALS: ParticleSpec[] = [
  { id: 1, leftPercent: 5, delaySec: -1, durationSec: 14, scale: 1.0, color: '#F9A8D4', driftVariant: 'a' },
  { id: 2, leftPercent: 15, delaySec: -6, durationSec: 16.5, scale: 0.75, color: '#FB7185', driftVariant: 'b' },
  { id: 3, leftPercent: 26, delaySec: -3, durationSec: 15, scale: 0.9, color: '#FBCFE8', driftVariant: 'c' },
  { id: 4, leftPercent: 37, delaySec: -9, durationSec: 17.5, scale: 0.7, color: '#FDBA74', driftVariant: 'a' },
  { id: 5, leftPercent: 48, delaySec: -4.5, durationSec: 13.5, scale: 1.05, color: '#FDA4AF', driftVariant: 'b' },
  { id: 6, leftPercent: 58, delaySec: -11, durationSec: 16, scale: 0.8, color: '#FDE68A', driftVariant: 'c' },
  { id: 7, leftPercent: 68, delaySec: -2.5, durationSec: 15.5, scale: 0.95, color: '#F9A8D4', driftVariant: 'a' },
  { id: 8, leftPercent: 78, delaySec: -7.5, durationSec: 17, scale: 0.68, color: '#FB923C', driftVariant: 'b' },
  { id: 9, leftPercent: 88, delaySec: -5, durationSec: 14.5, scale: 0.85, color: '#FBCFE8', driftVariant: 'c' },
  { id: 10, leftPercent: 95, delaySec: -10, durationSec: 15, scale: 0.75, color: '#FCA5A5', driftVariant: 'a' },
];

const HONEY_MOTES: ParticleSpec[] = [
  { id: 1, leftPercent: 10, delaySec: 0, durationSec: 12, scale: 0.9, color: '#FBBF24', driftVariant: 'a' },
  { id: 2, leftPercent: 30, delaySec: -4, durationSec: 15, scale: 0.7, color: '#FB923C', driftVariant: 'b' },
  { id: 3, leftPercent: 52, delaySec: -8, durationSec: 13.5, scale: 1.0, color: '#FDE68A', driftVariant: 'c' },
  { id: 4, leftPercent: 72, delaySec: -2, durationSec: 16, scale: 0.75, color: '#FCD34D', driftVariant: 'a' },
  { id: 5, leftPercent: 88, delaySec: -6.5, durationSec: 14, scale: 0.85, color: '#FDBA74', driftVariant: 'b' },
];

/* ── Theme 3 · Midnight Nebula: constellation stars ── */
const NEBULA_STARS: Array<{ id: number; left: number; top: number; size: number; delay: number }> = [
  { id: 1, left: 8, top: 11, size: 3, delay: 0 },
  { id: 2, left: 19, top: 7, size: 2.5, delay: 1.2 },
  { id: 3, left: 31, top: 17, size: 3, delay: 0.5 },
  { id: 4, left: 44, top: 8, size: 2, delay: 2.1 },
  { id: 5, left: 57, top: 14, size: 3.5, delay: 0.9 },
  { id: 6, left: 69, top: 6, size: 2.5, delay: 1.7 },
  { id: 7, left: 81, top: 13, size: 3, delay: 0.3 },
  { id: 8, left: 91, top: 22, size: 2, delay: 2.4 },
  { id: 9, left: 13, top: 27, size: 2, delay: 1.4 },
  { id: 10, left: 75, top: 25, size: 2.5, delay: 0.8 },
  { id: 11, left: 50, top: 31, size: 2, delay: 1.9 },
  { id: 12, left: 38, top: 4, size: 3, delay: 2.8 },
  { id: 13, left: 63, top: 33, size: 1.8, delay: 1.1 },
  { id: 14, left: 26, top: 38, size: 2.2, delay: 2.2 },
];

const NEBULA_DUST: ParticleSpec[] = [
  { id: 1, leftPercent: 9, delaySec: -1, durationSec: 16, scale: 0.8, color: '#A78BFA', driftVariant: 'a' },
  { id: 2, leftPercent: 24, delaySec: -7, durationSec: 18, scale: 0.6, color: '#22D3EE', driftVariant: 'b' },
  { id: 3, leftPercent: 41, delaySec: -3, durationSec: 15, scale: 0.9, color: '#C084FC', driftVariant: 'c' },
  { id: 4, leftPercent: 58, delaySec: -11, durationSec: 19, scale: 0.65, color: '#818CF8', driftVariant: 'a' },
  { id: 5, leftPercent: 73, delaySec: -5, durationSec: 16.5, scale: 0.85, color: '#F472B6', driftVariant: 'b' },
  { id: 6, leftPercent: 87, delaySec: -9, durationSec: 17, scale: 0.7, color: '#67E8F9', driftVariant: 'c' },
];

/* ── Theme 4 · Emerald Tide: bioluminescent fireflies ── */
const FIREFLIES: ParticleSpec[] = [
  { id: 1, leftPercent: 9, topPercent: 22, delaySec: 0, durationSec: 7.5, scale: 1.0, color: '#A3E635', driftVariant: 'a' },
  { id: 2, leftPercent: 18, topPercent: 64, delaySec: -2.2, durationSec: 9, scale: 0.8, color: '#4ADE80', driftVariant: 'b' },
  { id: 3, leftPercent: 29, topPercent: 38, delaySec: -4.1, durationSec: 8.5, scale: 0.9, color: '#BEF264', driftVariant: 'c' },
  { id: 4, leftPercent: 42, topPercent: 78, delaySec: -1.3, durationSec: 10, scale: 0.75, color: '#2DD4A7', driftVariant: 'a' },
  { id: 5, leftPercent: 54, topPercent: 28, delaySec: -5.5, durationSec: 8, scale: 1.1, color: '#A3E635', driftVariant: 'b' },
  { id: 6, leftPercent: 66, topPercent: 56, delaySec: -3.4, durationSec: 9.5, scale: 0.85, color: '#6EE7B7', driftVariant: 'c' },
  { id: 7, leftPercent: 77, topPercent: 34, delaySec: -6.1, durationSec: 7.8, scale: 0.95, color: '#BEF264', driftVariant: 'a' },
  { id: 8, leftPercent: 86, topPercent: 70, delaySec: -2.7, durationSec: 8.8, scale: 0.8, color: '#34D399', driftVariant: 'b' },
  { id: 9, leftPercent: 92, topPercent: 44, delaySec: -4.8, durationSec: 9.2, scale: 0.9, color: '#A3E635', driftVariant: 'c' },
  { id: 10, leftPercent: 35, topPercent: 16, delaySec: -1.9, durationSec: 8.2, scale: 0.7, color: '#5EEAD4', driftVariant: 'b' },
];

const SPORES: ParticleSpec[] = [
  { id: 1, leftPercent: 12, delaySec: 0, durationSec: 13, scale: 0.9, color: '#34D399', driftVariant: 'a' },
  { id: 2, leftPercent: 33, delaySec: -4, durationSec: 16, scale: 0.7, color: '#6EE7B7', driftVariant: 'b' },
  { id: 3, leftPercent: 57, delaySec: -8, durationSec: 14, scale: 1.0, color: '#A7F3D0', driftVariant: 'c' },
  { id: 4, leftPercent: 79, delaySec: -2, durationSec: 17, scale: 0.75, color: '#2DD4BF', driftVariant: 'a' },
  { id: 5, leftPercent: 92, delaySec: -6.5, durationSec: 15, scale: 0.85, color: '#4ADE80', driftVariant: 'b' },
];

export const ThemeAtmosphere: React.FC = () => {
  const { theme } = useApp();
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    applyAtmosphereVars(getSanctuaryPrefs());
  }, []);

  useEffect(() => {
    const root = containerRef.current;
    if (!root) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;
    let raf = 0;
    const onMove = (e: PointerEvent) => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        const x = e.clientX / window.innerWidth - 0.5;
        const y = e.clientY / window.innerHeight - 0.5;
        root.style.setProperty('--mx', `${(-x * 26).toFixed(1)}px`);
        root.style.setProperty('--my', `${(-y * 18).toFixed(1)}px`);
      });
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => {
      window.removeEventListener('pointermove', onMove);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden select-none"
    >
      {/* Cool-Lofty-Mystery Horizon Mist Veils */}
      <div
        className="horizon-veil absolute -bottom-24 left-[-10%] right-[-10%] h-72 blur-3xl"
        style={{
          background:
            'radial-gradient(ellipse 75% 65% at 50% 90%, var(--bubble-glow-1), var(--bubble-glow-2) 55%, transparent 80%)',
        }}
      />
      <div
        className="horizon-veil absolute bottom-12 left-[-5%] w-[55%] h-44 blur-3xl"
        style={{
          background:
            'radial-gradient(ellipse at 35% 70%, var(--aurora-1), transparent 72%)',
          opacity: 'calc(var(--mist-opacity, 0.72) * 0.16)',
        }}
      />

      {/* Soft organic loft glow blobs — parallax with the cursor */}
      <div
        className="absolute -top-28 -left-24 w-[26rem] h-[26rem] rounded-[44%_56%_62%_38%/48%_40%_60%_52%] opacity-70 blur-3xl ambient-orb"
        style={{
          background: 'var(--bubble-glow-1)',
          transform: 'translate3d(var(--mx, 0px), var(--my, 0px), 0)',
        }}
      />
      <div
        className="absolute top-1/3 -right-28 w-[30rem] h-[30rem] rounded-[58%_42%_46%_54%/40%_58%_42%_60%] opacity-60 blur-3xl ambient-orb-delayed"
        style={{
          background: 'var(--bubble-glow-2)',
          transform: 'translate3d(calc(var(--mx, 0px) * -1), calc(var(--my, 0px) * -1), 0)',
        }}
      />

      {/* Flowing aurora sky ribbons */}
      <div
        className="absolute -top-40 left-[-10%] w-[70%] h-[34rem] aurora-ribbon-a opacity-55 blur-3xl"
        style={{
          background:
            'linear-gradient(115deg, transparent 8%, var(--aurora-1) 34%, var(--aurora-2) 58%, var(--aurora-3) 78%, transparent 96%)',
          borderRadius: '48% 52% 60% 40%',
        }}
      />
      <div
        className="absolute -top-52 right-[-14%] w-[62%] h-[30rem] aurora-ribbon-b opacity-45 blur-3xl"
        style={{
          background:
            'linear-gradient(245deg, transparent 10%, var(--aurora-3) 36%, var(--aurora-2) 62%, var(--aurora-1) 84%, transparent 98%)',
          borderRadius: '58% 42% 44% 56%',
        }}
      />

      {/* THEME 1 · Aurora Dawn */}
      {theme === 'aurora-dawn' && (
        <>
          <div
            className="absolute top-1/4 left-1/3 w-96 h-72 rounded-full opacity-35 blur-3xl"
            style={{ background: 'radial-gradient(circle, rgba(124, 92, 255, 0.2), transparent 70%)' }}
          />
          {STARDUST.map((dot) => (
            <div
              key={dot.id}
              className={`atmosphere-particle stardust-fall-${dot.driftVariant}`}
              style={{
                left: `${dot.leftPercent}%`,
                animationDelay: `${dot.delaySec}s`,
                animationDuration: `calc(${dot.durationSec}s / var(--wind-speed, 1))`,
              }}
            >
              <svg
                width={Math.round(16 * dot.scale)}
                height={Math.round(16 * dot.scale)}
                viewBox="0 0 24 24"
                fill="none"
                style={{ opacity: 0.85 }}
              >
                {dot.id % 3 === 0 ? (
                  <path
                    d="M12 2L14.4 9.6L22 12L14.4 14.4L12 22L9.6 14.4L2 12L9.6 9.6L12 2Z"
                    fill={dot.color}
                  />
                ) : (
                  <circle cx="12" cy="12" r={dot.id % 2 === 0 ? 4 : 5.5} fill={dot.color} opacity="0.85" />
                )}
              </svg>
            </div>
          ))}
        </>
      )}

      {/* THEME 2 · Blossom Dusk */}
      {theme === 'blossom-dusk' && (
        <>
          <div
            className="absolute -top-24 right-12 w-80 h-80 rounded-full opacity-45 blur-3xl"
            style={{ background: 'radial-gradient(circle, rgba(251, 191, 36, 0.32), transparent 70%)' }}
          />
          {PETALS.map((petal) => (
            <div
              key={petal.id}
              className={`atmosphere-particle fall-${petal.driftVariant}`}
              style={{
                left: `${petal.leftPercent}%`,
                animationDelay: `${petal.delaySec}s`,
                animationDuration: `calc(${petal.durationSec}s / var(--wind-speed, 1))`,
              }}
            >
              <svg
                width={Math.round(19 * petal.scale)}
                height={Math.round(19 * petal.scale)}
                viewBox="0 0 24 24"
                fill="none"
                style={{ opacity: 0.8 }}
              >
                {petal.id % 2 === 0 ? (
                  <path
                    d="M12 3C15.5 5.2 18.5 9.2 17.4 14.2C16.6 17.8 13.9 20.4 12 20.8C10.1 20.4 7.4 17.8 6.6 14.2C5.5 9.2 8.5 5.2 12 3Z"
                    fill={petal.color}
                  />
                ) : (
                  <path
                    d="M18.5 4.5C12.2 4.5 6.8 8.3 5.5 14.8C4.9 17.6 6.2 19.6 8.8 19.2C14.8 18.2 18.8 12.6 18.5 4.5Z"
                    fill={petal.color}
                  />
                )}
              </svg>
            </div>
          ))}
          {HONEY_MOTES.map((mote) => (
            <div
              key={mote.id}
              className={`atmosphere-ember ember-rise-${mote.driftVariant}`}
              style={{
                left: `${mote.leftPercent}%`,
                width: `${Math.round(6 * mote.scale)}px`,
                height: `${Math.round(6 * mote.scale)}px`,
                backgroundColor: mote.color,
                boxShadow: `0 0 10px 2px ${mote.color}`,
                animationDelay: `${mote.delaySec}s`,
                animationDuration: `calc(${mote.durationSec}s / var(--wind-speed, 1))`,
              }}
            />
          ))}
        </>
      )}

      {/* THEME 3 · Midnight Nebula */}
      {theme === 'midnight-nebula' && (
        <>
          {NEBULA_STARS.map((star) => (
            <div
              key={star.id}
              className="atmosphere-star"
              style={{
                left: `${star.left}%`,
                top: `${star.top}%`,
                width: `${star.size}px`,
                height: `${star.size}px`,
                animationDelay: `${star.delay}s`,
              }}
            />
          ))}
          <div className="shooting-star" style={{ top: '12%', left: '68%', animationDelay: '1.5s' }} />
          <div className="shooting-star" style={{ top: '34%', left: '92%', animationDelay: '5s', width: '80px' }} />
          <div className="shooting-star" style={{ top: '58%', left: '54%', animationDelay: '3.2s', width: '64px', opacity: 0.7 }} />
          {NEBULA_DUST.map((dot) => (
            <div
              key={dot.id}
              className={`atmosphere-particle stardust-fall-${dot.driftVariant}`}
              style={{
                left: `${dot.leftPercent}%`,
                animationDelay: `${dot.delaySec}s`,
                animationDuration: `calc(${dot.durationSec}s / var(--wind-speed, 1))`,
              }}
            >
              <svg width={Math.round(14 * dot.scale)} height={Math.round(14 * dot.scale)} viewBox="0 0 24 24">
                <circle cx="12" cy="12" r="5" fill={dot.color} opacity="0.7" />
              </svg>
            </div>
          ))}
        </>
      )}

      {/* THEME 4 · Emerald Tide */}
      {theme === 'emerald-tide' && (
        <>
          <div
            className="hidden sm:block absolute top-14 right-14 w-28 h-28 rounded-full opacity-30 blur-xl"
            style={{ background: 'radial-gradient(circle, rgba(167, 243, 208, 0.8), transparent 72%)' }}
          />
          <div
            className="hidden sm:block absolute top-10 right-10 w-40 h-40 rounded-full opacity-12 blur-2xl"
            style={{ background: 'radial-gradient(circle, rgba(167, 243, 208, 0.5), transparent 75%)' }}
          />
          {FIREFLIES.map((fly) => (
            <div
              key={fly.id}
              className={`atmosphere-firefly firefly-float-${fly.driftVariant}`}
              style={{
                left: `${fly.leftPercent}%`,
                top: `${fly.topPercent}%`,
                width: `${Math.round(7 * fly.scale)}px`,
                height: `${Math.round(7 * fly.scale)}px`,
                backgroundColor: fly.color,
                boxShadow: `0 0 12px 3px ${fly.color}`,
                animationDelay: `${fly.delaySec}s`,
                animationDuration: `calc(${fly.durationSec}s / var(--wind-speed, 1))`,
              }}
            />
          ))}
          {SPORES.map((spore) => (
            <div
              key={spore.id}
              className={`atmosphere-ember ember-rise-${spore.driftVariant}`}
              style={{
                left: `${spore.leftPercent}%`,
                width: `${Math.round(8 * spore.scale)}px`,
                height: `${Math.round(8 * spore.scale)}px`,
                backgroundColor: spore.color,
                boxShadow: `0 0 12px 3px ${spore.color}`,
                opacity: 0.55,
                animationDelay: `${spore.delaySec}s`,
                animationDuration: `calc(${spore.durationSec}s / var(--wind-speed, 1))`,
              }}
            />
          ))}
        </>
      )}
    </div>
  );
};
