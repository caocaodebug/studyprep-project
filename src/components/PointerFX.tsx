import React, { useEffect, useRef } from 'react';

/**
 * PointerFX — the living-cursor layer.
 *  · Soft aurora aura that trails the mouse
 *  · Tiny sparkle trail (throttled, touch & reduced-motion aware)
 *  · Magnetic pull on `.magnetic` elements
 *  · 3D tilt + mouse-follow spotlight on `.tilt-card` elements
 * All via delegated listeners + compositor-only transforms.
 */
export const PointerFX: React.FC = () => {
  const auraRef = useRef<HTMLDivElement>(null);
  const lastSparkle = useRef(0);
  const tiltFrame = useRef(0);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const coarse = window.matchMedia('(pointer: coarse)').matches;
    if (reduced || coarse) return;

    const aura = auraRef.current;
    let raf = 0;
    let mx = -500;
    let my = -500;

    const paint = () => {
      raf = 0;
      if (aura) {
        aura.style.setProperty('--cx', `${mx}px`);
        aura.style.setProperty('--cy', `${my}px`);
      }
    };

    const spawnSparkle = (x: number, y: number) => {
      const el = document.createElement('div');
      el.className = 'sparkle-trail';
      const driftX = (Math.random() - 0.35) * 26;
      const driftY = 16 + Math.random() * 22;
      el.style.left = `${x}px`;
      el.style.top = `${y}px`;
      el.style.setProperty('--sx', `${driftX}px`);
      el.style.setProperty('--sy', `${driftY}px`);
      el.style.animationDuration = `${0.6 + Math.random() * 0.45}s`;
      const size = 3 + Math.random() * 5;
      el.style.width = `${size}px`;
      el.style.height = `${size}px`;
      document.body.appendChild(el);
      el.addEventListener('animationend', () => el.remove(), { once: true });
    };

    const onPointerMove = (e: PointerEvent) => {
      mx = e.clientX;
      my = e.clientY;
      if (!raf) raf = requestAnimationFrame(paint);

      const now = performance.now();
      if (now - lastSparkle.current > 90) {
        lastSparkle.current = now;
        spawnSparkle(e.clientX, e.clientY);
      }
    };

    const resetMagnetic = (el: HTMLElement) => {
      el.style.setProperty('--tx', '0px');
      el.style.setProperty('--ty', '0px');
    };

    const onPointerOver = (e: PointerEvent) => {
      const target = (e.target as HTMLElement | null)?.closest?.(
        '.tilt-card, .magnetic'
      ) as HTMLElement | null;
      if (!target) return;

      const isTilt = target.classList.contains('tilt-card');
      const isMagnetic = target.classList.contains('magnetic');

      const move = (ev: PointerEvent) => {
        const rect = target.getBoundingClientRect();
        if (isTilt) {
          if (!tiltFrame.current) {
            tiltFrame.current = requestAnimationFrame(() => {
              tiltFrame.current = 0;
              const r = target.getBoundingClientRect();
              const px = (ev.clientX - r.left) / r.width;
              const py = (ev.clientY - r.top) / r.height;
              target.style.setProperty('--ry', `${((px - 0.5) * 8).toFixed(2)}deg`);
              target.style.setProperty('--rx', `${((0.5 - py) * 8).toFixed(2)}deg`);
              target.style.setProperty('--mx', `${(px * 100).toFixed(1)}%`);
              target.style.setProperty('--my', `${(py * 100).toFixed(1)}%`);
            });
          }
        }
        if (isMagnetic) {
          const cx = rect.left + rect.width / 2;
          const cy = rect.top + rect.height / 2;
          target.style.setProperty('--tx', `${((ev.clientX - cx) * 0.2).toFixed(2)}px`);
          target.style.setProperty('--ty', `${((ev.clientY - cy) * 0.26).toFixed(2)}px`);
        }
      };

      const leave = () => {
        if (isTilt) {
          target.style.setProperty('--ry', '0deg');
          target.style.setProperty('--rx', '0deg');
        }
        if (isMagnetic) resetMagnetic(target);
        target.removeEventListener('pointermove', move);
        target.removeEventListener('pointerleave', leave);
      };

      target.addEventListener('pointermove', move, { passive: true });
      target.addEventListener('pointerleave', leave);
    };

    document.addEventListener('pointermove', onPointerMove, { passive: true });
    document.addEventListener('pointerover', onPointerOver, { passive: true });
    document.body.classList.add('cursor-active');

    return () => {
      document.removeEventListener('pointermove', onPointerMove);
      document.removeEventListener('pointerover', onPointerOver);
      document.body.classList.remove('cursor-active');
      if (raf) cancelAnimationFrame(raf);
      if (tiltFrame.current) cancelAnimationFrame(tiltFrame.current);
    };
  }, []);

  return <div ref={auraRef} className="cursor-aura" aria-hidden="true" />;
};
