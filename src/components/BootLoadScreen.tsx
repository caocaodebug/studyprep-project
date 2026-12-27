import React, { useEffect, useMemo, useState } from 'react';
import { useApp } from '../context/AppContext';
import { MathText } from './MathText';
import { ArrowRight, Layers } from 'lucide-react';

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
    }, 240);
  };

  useEffect(() => {
    const start = performance.now();
    const duration = 1400;
    let rafId = 0;

    const tick = (now: number) => {
      const elapsed = now - start;
      const ratio = Math.min(1, elapsed / duration);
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
      className={`boot transition-opacity duration-300 ${
        isFading ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
      role="status"
      aria-label="Loading Study Master Sanctuary"
    >
      <div className="boot-card">
        <div className="row center" style={{ gap: 12 }}>
          <span className="brand-mark" style={{ width: 46, height: 46, borderRadius: 16 }}>
            <Layers className="w-5 h-5" />
          </span>
        </div>

        <div className="boot-title">
          {language === 'km' ? 'បន្ទប់សិក្សាថ្នាក់ទី១២ · STUDY SANCTUARY' : 'GRADE 12 SANCTUARY · OBSERVATORY'}
        </div>

        <h1 style={{ fontSize: 'clamp(1.6rem, 3.2vw, 2.2rem)', color: '#fff' }}>{t.brandName}</h1>

        <div className="boot-identity">
          <MathText text={chosenCrest.formula} />
          <div className="tiny mt-2" style={{ color: 'rgba(255,255,255,0.72)' }}>
            <MathText text={language === 'km' ? chosenCrest.labelKm : chosenCrest.labelEn} />
          </div>
        </div>

        <div className="col" style={{ width: '100%', gap: 8 }}>
          <div className="boot-bar">
            <i style={{ width: `${progress}%` }} />
          </div>
          <div className="row between tiny mono" style={{ color: 'rgba(255,255,255,0.74)' }}>
            <span>{language === 'km' ? 'កំពុងរៀបចំបរិយាកាសសិក្សា...' : 'Preparing sanctuary...'}</span>
            <span>{progress}%</span>
          </div>
        </div>

        <button
          type="button"
          onClick={finishBoot}
          className="btn btn-sm"
          style={{
            background: 'rgba(255,255,255,0.14)',
            borderColor: 'rgba(255,255,255,0.28)',
            color: '#fff',
          }}
        >
          <span>{language === 'km' ? 'រំលង & ចូលម៉ឺនុយ' : 'Enter Sanctuary'}</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
};
