import React, { useEffect, useRef, useState } from 'react';
import { useApp } from '../context/AppContext';
import { applyAtmosphereVars, getSanctuaryPrefs, SanctuaryPrefs } from '../utils/sanctuaryEffects';

interface CanvasParticle {
  x: number;
  y: number;
  r: number;
  s: number;
  a: number;
  drift: number;
  hue: string;
}

const THEME_PARTICLE_HUES: Record<string, [string, string, string]> = {
  'aurora-dawn': ['242,112,74', '243,160,190', '255,255,255'],
  'blossom-dusk': ['243,160,190', '242,112,74', '245,196,81'],
  'midnight-nebula': ['255,133,96', '160,110,255', '245,242,255'],
  'emerald-tide': ['143,224,196', '255,133,96', '245,196,81'],
};

export const ThemeAtmosphere: React.FC = () => {
  const { theme } = useApp();
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const layerRef = useRef<HTMLDivElement>(null);
  const [prefs, setPrefs] = useState<SanctuaryPrefs>(() => getSanctuaryPrefs());

  useEffect(() => {
    applyAtmosphereVars(prefs);
  }, [prefs]);

  useEffect(() => {
    const syncPrefs = () => setPrefs(getSanctuaryPrefs());
    window.addEventListener('sanctuary-prefs-changed', syncPrefs);
    return () => window.removeEventListener('sanctuary-prefs-changed', syncPrefs);
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const isReduced =
      document.documentElement.dataset.motion === 'reduced' ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (isReduced) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const palette = THEME_PARTICLE_HUES[theme] || THEME_PARTICLE_HUES['aurora-dawn'];
    let raf = 0;
    let w = 0;
    let h = 0;
    const dpr = Math.min(1.25, window.devicePixelRatio || 1);
    let particles: CanvasParticle[] = [];

    const resize = () => {
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = w < 768 ? 12 : 22;
      particles = Array.from({ length: count }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        r: 1 + Math.random() * 2.4,
        s: 0.22 + Math.random() * 0.5,
        a: 0.14 + Math.random() * 0.3,
        drift: Math.random() * Math.PI * 2,
        hue: Math.random() < 0.45 ? palette[0] : Math.random() < 0.55 ? palette[1] : palette[2],
      }));
    };

    resize();
    window.addEventListener('resize', resize, { passive: true });

    let visible = true;
    const onVis = () => {
      visible = document.visibilityState === 'visible';
      if (visible) {
        lastDraw = 0;
        raf = requestAnimationFrame(loop);
      }
    };
    document.addEventListener('visibilitychange', onVis);

    let t = 0;
    let lastDraw = 0;
    const wind = prefs.windSpeed || 1;
    const loop = (now: number) => {
      if (!visible) return;
      if (document.documentElement.dataset.motion === 'reduced') {
        ctx.clearRect(0, 0, w, h);
        return;
      }
      if (!lastDraw || now - lastDraw >= 32) {
        lastDraw = now;
        t += 0.032;
        ctx.clearRect(0, 0, w, h);
        for (const p of particles) {
          p.y -= p.s * wind * 0.9;
          p.x += Math.sin(t + p.drift) * 0.35 * wind;
          if (p.y < -10) {
            p.y = h + 10;
            p.x = Math.random() * w;
          }
          if (p.x < -10) p.x = w + 10;
          if (p.x > w + 10) p.x = -10;
          ctx.beginPath();
          ctx.fillStyle = `rgba(${p.hue},${p.a})`;
          ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      raf = requestAnimationFrame(loop);
    };

    raf = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
      document.removeEventListener('visibilitychange', onVis);
    };
  }, [theme, prefs.windSpeed]);

  useEffect(() => {
    let moveRaf = 0;
    let targetX = 0;
    let targetY = 0;
    const flush = () => {
      moveRaf = 0;
      if (layerRef.current) {
        layerRef.current.style.transform = `translate3d(${targetX}px, ${targetY}px, 0)`;
      }
    };
    const onMove = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return;
      if (document.documentElement.dataset.motion === 'reduced') {
        if (layerRef.current) layerRef.current.style.transform = '';
        return;
      }
      const px = e.clientX / window.innerWidth - 0.5;
      const py = e.clientY / window.innerHeight - 0.5;
      targetX = Number((px * -16).toFixed(1));
      targetY = Number((py * -10).toFixed(1));
      if (!moveRaf) {
        moveRaf = requestAnimationFrame(flush);
      }
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => {
      window.removeEventListener('pointermove', onMove);
      if (moveRaf) cancelAnimationFrame(moveRaf);
    };
  }, []);

  return (
    <>
      <div className="ambient print:hidden" aria-hidden="true">
        <div
          ref={layerRef}
          style={{
            position: 'absolute',
            inset: 0,
          }}
        >
          <span className="bloom b1" />
          <span className="bloom b2" />
          <span className="bloom b3" />
        </div>
        <div className="horizon-mist" style={{ opacity: prefs.mistOpacity }} />
        <canvas ref={canvasRef} />
      </div>
      <div className="grain print:hidden" aria-hidden="true" />
    </>
  );
};
