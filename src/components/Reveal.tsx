import React, { useEffect, useRef, useState } from 'react';

interface RevealProps {
  children: React.ReactNode;
  /** Extra classes for the wrapper */
  className?: string;
  /** Stagger delay in ms for sibling choreography */
  delayMs?: number;
  /** Alias for delayMs */
  delay?: number;
  as?: 'div' | 'section' | 'li';
  style?: React.CSSProperties;
  onPointerMove?: React.PointerEventHandler<HTMLElement>;
}

/** Fades & floats its children into view when scrolled into the viewport. */
export const Reveal: React.FC<RevealProps> = ({
  children,
  className = '',
  delayMs,
  delay,
  as = 'div',
  style,
  onPointerMove,
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(false);
  const effectiveDelay = delayMs ?? delay ?? 0;

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === 'undefined' || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setShown(true);
      return;
    }
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setShown(true);
            obs.disconnect();
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -24px 0px' }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  const Tag = as as 'div';
  return (
    <Tag
      ref={ref}
      className={`reveal ${shown ? 'in revealed' : ''} ${className}`}
      onPointerMove={onPointerMove}
      style={{
        ...style,
        ...(effectiveDelay ? { transitionDelay: `${effectiveDelay}ms` } : {}),
      }}
    >
      {children}
    </Tag>
  );
};
