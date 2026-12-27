import React, { useEffect, useRef } from 'react';

/**
 * PointerFX — lightweight 60 FPS living-cursor layer.
 * Zero DOM mutations on pointer move; compositor-only aura transform.
 */
export const PointerFX: React.FC = () => {
  const auraRef = useRef<HTMLDivElement>(null);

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
        aura.style.transform = `translate3d(${mx}px, ${my}px, 0)`;
      }
    };

    const onPointerMove = (e: PointerEvent) => {
      mx = e.clientX;
      my = e.clientY;
      if (!raf) raf = requestAnimationFrame(paint);
    };

    document.addEventListener('pointermove', onPointerMove, { passive: true });
    document.body.classList.add('cursor-active');

    return () => {
      document.removeEventListener('pointermove', onPointerMove);
      document.body.classList.remove('cursor-active');
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return <div ref={auraRef} className="cursor-aura" aria-hidden="true" />;
};
