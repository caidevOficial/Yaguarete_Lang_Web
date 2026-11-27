import React, { useRef } from 'react';

interface SpotlightCardProps {
  children: React.ReactNode;
  className?: string;
  accent?: 'blue' | 'cyan' | 'sky' | 'emerald';
  interactive?: boolean;
}

const ACCENT_RGB: Record<NonNullable<SpotlightCardProps['accent']>, string> = {
  blue: '0, 102, 255',
  cyan: '0, 212, 255',
  sky: '56, 189, 248',
  emerald: '16, 185, 129',
};

export const SpotlightCard: React.FC<SpotlightCardProps> = ({
  children,
  className = '',
  accent = 'cyan',
  interactive = true,
}) => {
  const cardRef = useRef<HTMLDivElement | null>(null);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse' || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    cardRef.current.style.setProperty('--spot-x', `${e.clientX - rect.left}px`);
    cardRef.current.style.setProperty('--spot-y', `${e.clientY - rect.top}px`);
  };

  return (
    <div
      ref={cardRef}
      onPointerMove={handlePointerMove}
      style={{ '--spot-rgb': ACCENT_RGB[accent] } as React.CSSProperties}
      className={`yag-spotlight-card ${interactive ? 'yag-spotlight-lift' : ''} ${className}`}
    >
      <div className="yag-spotlight-glow pointer-events-none" aria-hidden="true" />
      <div className="relative z-10 flex h-full flex-col justify-between">{children}</div>
    </div>
  );
};
