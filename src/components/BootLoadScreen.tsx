import React, { useEffect, useMemo, useState } from 'react';
import { useApp } from '../context/AppContext';
import { MathText } from './MathText';
import { ArrowRight, Compass } from 'lucide-react';

interface BootLoadScreenProps {
  onComplete: () => void;
}

const BOOT_EQUATIONS: Array<{ formula: string; labelKm: string; labelEn: string }> = [
  {
    formula: '$e^{i\\pi} + 1 = 0$',
    labelKm: 'សមភាពអឺឡែរ · គណិតវិទ្យាថ្នាក់ទី១២',
    labelEn: "Euler's Identity · Grade 12 Sanctuary",
  },
  {
    formula: '$\\lim_{x \\to 0} \\frac{\\sin x}{x} = 1$',
    labelKm: 'លីមីតមូលដ្ឋាន · ការវិភាគអនុគមន៍',
    labelEn: 'Trigonometric Limit · Calculus Readiness',
  },
  {
    formula: '$\\Delta G = \\Delta H - T\\Delta S$',
    labelKm: 'ទែម៉ូឌីណាមិក · គីមីវិទ្យា',
    labelEn: 'Gibbs Free Energy · Physical Chemistry',
  },
  {
    formula: '$u(t) = U_0 \\cos(\\omega t + \\varphi)$',
    labelKm: 'រលក និងរំញ័រ · រូបវិទ្យា',
    labelEn: 'Harmonic Oscillation · Wave Physics',
  },
];

export const BootLoadScreen: React.FC<BootLoadScreenProps> = ({ onComplete }) => {
  const { language, t } = useApp();
  const [progress, setProgress] = useState(8);
  const [isFading, setIsFading] = useState(false);

  const chosenCrest = useMemo(() => {
    return BOOT_EQUATIONS[Math.floor(Math.random() * BOOT_EQUATIONS.length)];
  }, []);

  const finishBoot = () => {
    if (isFading) return;
    setProgress(100);
    setIsFading(true);
    window.setTimeout(() => {
      onComplete();
    }, 260);
  };

  useEffect(() => {
    const start = performance.now();
    const duration = 1450;
    let rafId = 0;

    const tick = (now: number) => {
      const elapsed = now - start;
      const ratio = Math.min(1, elapsed / duration);
      // Smooth ease-out curve
      const eased = 1 - Math.pow(1 - ratio, 2.4);
      setProgress(Math.round(8 + eased * 92));
      if (ratio < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        window.setTimeout(() => finishBoot(), 180);
      }
    };

    rafId = requestAnimationFrame(tick);

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Enter' || e.key === 'Escape' || e.code === 'Space') {
        finishBoot();
      }
    };
    window.addEventListener('keydown', onKey);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('keydown', onKey);
    };
  }, []);

  return (
    <div
      className={`fixed inset-0 z-[70] flex flex-col items-center justify-center p-6 overflow-hidden transition-opacity duration-300 ${
        isFading ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
      style={{
        background:
          'radial-gradient(ellipse 90% 70% at 50% 25%, var(--bubble-glow-1), transparent 70%), radial-gradient(ellipse 80% 60% at 50% 90%, var(--bubble-glow-2), transparent 75%), var(--bg-canvas)',
      }}
      role="status"
      aria-label="Loading Study Master Sanctuary"
    >
      {/* Drifting Lofty Mist Veil */}
      <div
        aria-hidden="true"
        className="boot-mist-drift pointer-events-none absolute inset-x-[-12%] bottom-[-18%] h-[55%] blur-3xl"
        style={{
          background:
            'linear-gradient(180deg, transparent, var(--bubble-glow-1) 45%, var(--bubble-glow-2) 100%)',
        }}
      />

      <div className="relative z-10 w-full max-w-md flex flex-col items-center text-center space-y-7">
        {/* Orbital Crest + Brand Seal */}
        <div className="relative w-32 h-32 flex items-center justify-center">
          <svg
            viewBox="0 0 120 120"
            className="boot-orbital absolute inset-0 w-full h-full"
            aria-hidden="true"
          >
            <circle
              cx="60"
              cy="60"
              r="54"
              fill="none"
              stroke="var(--border-cozy)"
              strokeWidth="1.2"
              strokeDasharray="6 6"
            />
            <circle
              cx="60"
              cy="60"
              r="45"
              fill="none"
              stroke="var(--accent-primary)"
              strokeWidth="1.8"
              strokeDasharray="48 180"
              strokeLinecap="round"
            />
            <circle cx="60" cy="6" r="3" fill="var(--aurora-1)" />
          </svg>

          <div className="w-18 h-18 rounded-2xl overflow-hidden border border-[var(--border-cozy)] shadow-xl bg-[#1B3553] relative z-10">
            <img
              src="/assets/aistudio/image_a533075e.png"
              alt="Study Master"
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        {/* Sanctuary Title */}
        <div className="space-y-1.5">
          <div className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.2em] theme-accent-text">
            <Compass className="w-3.5 h-3.5" />
            <span>{language === 'km' ? 'បន្ទប់សិក្សាថ្នាក់ទី១២' : 'Grade 12 Observatory'}</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-khmer-heading font-bold tracking-tight">
            <span className="aurora-text">{t.brandName}</span>
          </h1>
        </div>

        {/* Mathematical KaTeX Crest Pill */}
        <div className="ledger-card w-full px-5 py-4 space-y-1.5 text-center">
          <div className="text-lg sm:text-xl font-semibold">
            <MathText text={chosenCrest.formula} />
          </div>
          <div className="text-[11px] theme-text-muted">
            <MathText text={language === 'km' ? chosenCrest.labelKm : chosenCrest.labelEn} />
          </div>
        </div>

        {/* Sleek Horizon Filament Loader */}
        <div className="w-full space-y-2.5">
          <div className="h-1.5 w-full rounded-full theme-muted overflow-hidden border border-[var(--border-cozy)]">
            <div
              className="progress-shimmer h-full rounded-full transition-all duration-150"
              style={{
                width: `${progress}%`,
                background: 'linear-gradient(90deg, var(--aurora-1), var(--aurora-2), var(--aurora-3))',
              }}
            />
          </div>
          <div className="flex items-center justify-between text-[11px] font-mono theme-text-muted tabular-nums">
            <span>{language === 'km' ? 'កំពុងរៀបចំបរិយាកាសសិក្សា...' : 'Preparing sanctuary...'}</span>
            <span>{progress}%</span>
          </div>
        </div>

        <button
          type="button"
          onClick={finishBoot}
          className="text-xs font-semibold theme-text-muted hover:text-[var(--accent-primary)] inline-flex items-center gap-1.5 transition-colors pt-1"
        >
          <span>{language === 'km' ? 'រំលង & ចូលម៉ឺនុយ' : 'Enter Observatory'}</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
};
