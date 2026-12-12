import React from 'react';
import { useApp } from '../context/AppContext';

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

const AUTUMN_LEAVES: ParticleSpec[] = [
  { id: 1, leftPercent: 6, delaySec: 0, durationSec: 13, scale: 0.9, color: '#D97706', driftVariant: 'a' },
  { id: 2, leftPercent: 14, delaySec: -4, durationSec: 16, scale: 0.72, color: '#B45309', driftVariant: 'b' },
  { id: 3, leftPercent: 24, delaySec: -8, durationSec: 14.5, scale: 1.0, color: '#EA580C', driftVariant: 'c' },
  { id: 4, leftPercent: 34, delaySec: -2, durationSec: 17, scale: 0.68, color: '#CA8A04', driftVariant: 'a' },
  { id: 5, leftPercent: 44, delaySec: -10, durationSec: 15, scale: 0.85, color: '#C2410C', driftVariant: 'b' },
  { id: 6, leftPercent: 55, delaySec: -5.5, durationSec: 13.5, scale: 0.76, color: '#D97706', driftVariant: 'c' },
  { id: 7, leftPercent: 65, delaySec: -12, durationSec: 18, scale: 0.95, color: '#9A3412', driftVariant: 'a' },
  { id: 8, leftPercent: 75, delaySec: -3, durationSec: 14, scale: 0.7, color: '#EAB308', driftVariant: 'b' },
  { id: 9, leftPercent: 84, delaySec: -7, durationSec: 16.5, scale: 0.88, color: '#B45309', driftVariant: 'c' },
  { id: 10, leftPercent: 93, delaySec: -1.5, durationSec: 15.5, scale: 0.75, color: '#EA580C', driftVariant: 'a' },
  { id: 11, leftPercent: 19, delaySec: -11, durationSec: 19, scale: 0.62, color: '#D97706', driftVariant: 'c' },
  { id: 12, leftPercent: 60, delaySec: -9, durationSec: 16, scale: 0.8, color: '#CA8A04', driftVariant: 'b' },
];

const SAKURA_PETALS: ParticleSpec[] = [
  { id: 1, leftPercent: 5, delaySec: -1, durationSec: 14, scale: 0.9, color: '#F9A8D4', driftVariant: 'a' },
  { id: 2, leftPercent: 15, delaySec: -6, durationSec: 17, scale: 0.72, color: '#FBCFE8', driftVariant: 'b' },
  { id: 3, leftPercent: 26, delaySec: -3, durationSec: 15, scale: 0.85, color: '#86EFAC', driftVariant: 'c' },
  { id: 4, leftPercent: 37, delaySec: -9, durationSec: 18, scale: 0.7, color: '#F472B6', driftVariant: 'a' },
  { id: 5, leftPercent: 48, delaySec: -4.5, durationSec: 13.5, scale: 0.92, color: '#FBCFE8', driftVariant: 'b' },
  { id: 6, leftPercent: 58, delaySec: -11, durationSec: 16.5, scale: 0.78, color: '#6EE7B7', driftVariant: 'c' },
  { id: 7, leftPercent: 68, delaySec: -2.5, durationSec: 15.5, scale: 0.88, color: '#F9A8D4', driftVariant: 'a' },
  { id: 8, leftPercent: 78, delaySec: -7.5, durationSec: 17.5, scale: 0.68, color: '#FDE68A', driftVariant: 'b' },
  { id: 9, leftPercent: 88, delaySec: -5, durationSec: 14.5, scale: 0.82, color: '#FBCFE8', driftVariant: 'c' },
  { id: 10, leftPercent: 95, delaySec: -10, durationSec: 16, scale: 0.74, color: '#A7F3D0', driftVariant: 'a' },
];

const LANTERN_EMBERS: ParticleSpec[] = [
  { id: 1, leftPercent: 8, delaySec: 0, durationSec: 12, scale: 0.9, color: '#FBBF24', driftVariant: 'a' },
  { id: 2, leftPercent: 18, delaySec: -4, durationSec: 15, scale: 0.7, color: '#F59E0B', driftVariant: 'b' },
  { id: 3, leftPercent: 28, delaySec: -8, durationSec: 13.5, scale: 1.0, color: '#FDE68A', driftVariant: 'c' },
  { id: 4, leftPercent: 40, delaySec: -2, durationSec: 16, scale: 0.75, color: '#FB923C', driftVariant: 'a' },
  { id: 5, leftPercent: 52, delaySec: -6.5, durationSec: 14, scale: 0.85, color: '#FBBF24', driftVariant: 'b' },
  { id: 6, leftPercent: 64, delaySec: -10, durationSec: 17, scale: 0.65, color: '#FDE047', driftVariant: 'c' },
  { id: 7, leftPercent: 76, delaySec: -3.5, durationSec: 12.5, scale: 0.95, color: '#F59E0B', driftVariant: 'a' },
  { id: 8, leftPercent: 86, delaySec: -7, durationSec: 15.5, scale: 0.72, color: '#FDBA74', driftVariant: 'b' },
  { id: 9, leftPercent: 94, delaySec: -5, durationSec: 13, scale: 0.8, color: '#FDE68A', driftVariant: 'c' },
];

const TWILIGHT_STARS: Array<{ id: number; left: number; top: number; size: number; delay: number }> = [
  { id: 1, left: 10, top: 12, size: 3, delay: 0 },
  { id: 2, left: 22, top: 8, size: 2.5, delay: 1.2 },
  { id: 3, left: 36, top: 18, size: 3, delay: 0.5 },
  { id: 4, left: 49, top: 9, size: 2, delay: 2.1 },
  { id: 5, left: 63, top: 15, size: 3.5, delay: 0.9 },
  { id: 6, left: 74, top: 7, size: 2.5, delay: 1.7 },
  { id: 7, left: 88, top: 14, size: 3, delay: 0.3 },
  { id: 8, left: 93, top: 24, size: 2, delay: 2.4 },
  { id: 9, left: 15, top: 28, size: 2, delay: 1.4 },
  { id: 10, left: 81, top: 26, size: 2.5, delay: 0.8 },
];

const FOREST_FIREFLIES: ParticleSpec[] = [
  { id: 1, leftPercent: 9, topPercent: 22, delaySec: 0, durationSec: 7.5, scale: 1.0, color: '#A3E635', driftVariant: 'a' },
  { id: 2, leftPercent: 18, topPercent: 64, delaySec: -2.2, durationSec: 9, scale: 0.8, color: '#4ADE80', driftVariant: 'b' },
  { id: 3, leftPercent: 29, topPercent: 38, delaySec: -4.1, durationSec: 8.5, scale: 0.9, color: '#BEF264', driftVariant: 'c' },
  { id: 4, leftPercent: 42, topPercent: 78, delaySec: -1.3, durationSec: 10, scale: 0.75, color: '#34D399', driftVariant: 'a' },
  { id: 5, leftPercent: 54, topPercent: 28, delaySec: -5.5, durationSec: 8, scale: 1.1, color: '#A3E635', driftVariant: 'b' },
  { id: 6, leftPercent: 66, topPercent: 56, delaySec: -3.4, durationSec: 9.5, scale: 0.85, color: '#6EE7B7', driftVariant: 'c' },
  { id: 7, leftPercent: 77, topPercent: 34, delaySec: -6.1, durationSec: 7.8, scale: 0.95, color: '#BEF264', driftVariant: 'a' },
  { id: 8, leftPercent: 86, topPercent: 70, delaySec: -2.7, durationSec: 8.8, scale: 0.8, color: '#4ADE80', driftVariant: 'b' },
  { id: 9, leftPercent: 92, topPercent: 44, delaySec: -4.8, durationSec: 9.2, scale: 0.9, color: '#A3E635', driftVariant: 'c' },
  { id: 10, leftPercent: 35, topPercent: 16, delaySec: -1.9, durationSec: 8.2, scale: 0.7, color: '#6EE7B7', driftVariant: 'b' },
];

export const ThemeAtmosphere: React.FC = () => {
  const { theme } = useApp();

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden select-none"
    >
      {/* Soft organic loft glow blobs tuned per theme */}
      <div
        className="absolute -top-28 -left-24 w-96 h-96 rounded-[44%_56%_62%_38%/48%_40%_60%_52%] opacity-65 blur-3xl ambient-orb"
        style={{ background: 'var(--bubble-glow-1)' }}
      />
      <div
        className="absolute top-1/3 -right-28 w-[28rem] h-[28rem] rounded-[58%_42%_46%_54%/40%_58%_42%_60%] opacity-55 blur-3xl ambient-orb-delayed"
        style={{ background: 'var(--bubble-glow-2)' }}
      />

      {/* THEME 1: Golden Autumn Courtyard (Falling Maple & Birch Leaves) */}
      {theme === 'warm-latte' && (
        <>
          <div
            className="absolute -top-20 right-10 w-80 h-80 rounded-full opacity-40 blur-3xl"
            style={{ background: 'radial-gradient(circle, rgba(245, 158, 11, 0.28), transparent 70%)' }}
          />
          {AUTUMN_LEAVES.map((leaf) => (
            <div
              key={leaf.id}
              className={`atmosphere-particle leaf-fall-${leaf.driftVariant}`}
              style={{
                left: `${leaf.leftPercent}%`,
                animationDelay: `${leaf.delaySec}s`,
                animationDuration: `${leaf.durationSec}s`,
              }}
            >
              <svg
                width={Math.round(22 * leaf.scale)}
                height={Math.round(22 * leaf.scale)}
                viewBox="0 0 24 24"
                fill="none"
                style={{ opacity: 0.72 }}
              >
                {leaf.id % 2 === 0 ? (
                  <path
                    d="M12 2C12 2 14.2 6.4 17.5 6.8C16.2 9 16.5 10.6 19.8 11.4C17.2 13.4 16.4 15.2 17.2 17.5C14.7 16.9 13 17.7 12 20.5C11 17.7 9.3 16.9 6.8 17.5C7.6 15.2 6.8 13.4 4.2 11.4C7.5 10.6 7.8 9 6.5 6.8C9.8 6.4 12 2 12 2Z"
                    fill={leaf.color}
                  />
                ) : (
                  <path
                    d="M18.5 4.5C12.2 4.5 6.8 8.3 5.5 14.8C4.9 17.6 6.2 19.6 8.8 19.2C14.8 18.2 18.8 12.6 18.5 4.5Z"
                    fill={leaf.color}
                  />
                )}
              </svg>
            </div>
          ))}
        </>
      )}

      {/* THEME 2: Sakura & Mint Terrace (Drifting Blossoms & Breeze Motes) */}
      {theme === 'matcha-linen' && (
        <>
          <div
            className="absolute -top-24 left-1/4 w-96 h-72 rounded-full opacity-45 blur-3xl"
            style={{ background: 'radial-gradient(circle, rgba(244, 114, 182, 0.16), transparent 70%)' }}
          />
          {SAKURA_PETALS.map((petal) => (
            <div
              key={petal.id}
              className={`atmosphere-particle petal-drift-${petal.driftVariant}`}
              style={{
                left: `${petal.leftPercent}%`,
                animationDelay: `${petal.delaySec}s`,
                animationDuration: `${petal.durationSec}s`,
              }}
            >
              <svg
                width={Math.round(18 * petal.scale)}
                height={Math.round(18 * petal.scale)}
                viewBox="0 0 24 24"
                fill="none"
                style={{ opacity: 0.78 }}
              >
                <path
                  d="M12 3C15.5 5.2 18.5 9.2 17.4 14.2C16.6 17.8 13.9 20.4 12 20.8C10.1 20.4 7.4 17.8 6.6 14.2C5.5 9.2 8.5 5.2 12 3Z"
                  fill={petal.color}
                />
              </svg>
            </div>
          ))}
        </>
      )}

      {/* THEME 3: Starlit Lantern Loft (Warm Rising Embers & Twilight Stars) */}
      {theme === 'midnight-mocha' && (
        <>
          {TWILIGHT_STARS.map((star) => (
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
          {LANTERN_EMBERS.map((ember) => (
            <div
              key={ember.id}
              className={`atmosphere-ember ember-rise-${ember.driftVariant}`}
              style={{
                left: `${ember.leftPercent}%`,
                width: `${Math.round(6 * ember.scale)}px`,
                height: `${Math.round(6 * ember.scale)}px`,
                backgroundColor: ember.color,
                boxShadow: `0 0 10px 2px ${ember.color}`,
                animationDelay: `${ember.delaySec}s`,
                animationDuration: `${ember.durationSec}s`,
              }}
            />
          ))}
        </>
      )}

      {/* THEME 4: Moonlit Firefly Forest (Crescent Halo & Bioluminescent Fireflies) */}
      {theme === 'deep-forest' && (
        <>
          <div
            className="hidden sm:block absolute top-14 right-14 w-24 h-24 rounded-full opacity-25 blur-xl"
            style={{ background: 'radial-gradient(circle, rgba(167, 243, 208, 0.75), transparent 72%)' }}
          />
          {FOREST_FIREFLIES.map((fly) => (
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
                animationDuration: `${fly.durationSec}s`,
              }}
            />
          ))}
        </>
      )}
    </div>
  );
};
