'use client';

import React, { useState } from 'react';
import { cn } from '@/lib/utils';
import { GridPattern } from '@/components/ui/grid-pattern';

interface InteractiveHeroBannerProps {
  children: React.ReactNode;
  className?: string;
}

export const InteractiveHeroBanner: React.FC<InteractiveHeroBannerProps> = ({
  children,
  className,
}) => {
  const [mousePos, setMousePos] = useState({ x: 50, y: 50 });
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setMousePos({ x, y });
  };

  return (
    <section
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className={cn(
        'group relative w-full flex items-center bg-gradient-to-br from-[#eef5f0] via-[#f9fbfa] to-[#f7eff2] overflow-hidden border-b border-slate-200/80',
        className
      )}
    >
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute -top-28 -right-24 w-[520px] h-[520px] rounded-full bg-[radial-gradient(circle,rgba(0,68,40,0.10)_0%,transparent_70%)] transition-transform duration-700 group-hover:scale-110" />
        <div className="absolute -bottom-28 -left-24 w-[460px] h-[460px] rounded-full bg-[radial-gradient(circle,rgba(140,36,66,0.09)_0%,transparent_70%)] transition-transform duration-700 group-hover:scale-110" />

        <div
          className="absolute inset-0 transition-opacity duration-300"
          style={{
            opacity: isHovered ? 1 : 0,
            background: `radial-gradient(480px circle at ${mousePos.x}% ${mousePos.y}%, rgba(0, 102, 61, 0.14), rgba(140, 36, 66, 0.06) 45%, transparent 75%)`,
          }}
        />

        <GridPattern
          squares={[
            [4, 4],
            [5, 1],
            [8, 2],
            [5, 3],
            [5, 5],
            [10, 10],
            [12, 15],
            [15, 10],
            [10, 15],
            [14, 5],
            [18, 8],
            [21, 12],
          ]}
          className={cn(
            '[mask-image:radial-gradient(650px_circle_at_70%_40%,white,transparent)]',
            'inset-x-0 inset-y-[-30%] h-[200%] skew-y-12 fill-[#004428]/10 stroke-[#004428]/15 transition-all duration-500 group-hover:fill-[#004428]/15 group-hover:stroke-[#004428]/25'
          )}
        />
      </div>

      {children}
    </section>
  );
};
