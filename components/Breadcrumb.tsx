'use client';

import React from 'react';
import Link from 'next/link';
import { ChevronRight } from 'lucide-react';
import { cn } from '@/lib/utils';

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface BreadcrumbProps {
  items: BreadcrumbItem[];
  variant?: 'light' | 'dark';
  className?: string;
}

export const Breadcrumb: React.FC<BreadcrumbProps> = ({
  items,
  variant = 'light',
  className,
}) => {
  const isDark = variant === 'dark';

  return (
    <nav
      aria-label="Breadcrumb"
      className={cn(
        'flex items-center gap-2 text-[12px] sm:text-[13px] mb-5 flex-wrap',
        isDark ? 'text-white/65' : 'text-slate-500',
        className
      )}
    >
      {items.map((item, idx) => {
        const isLast = idx === items.length - 1;
        return (
          <React.Fragment key={`${item.label}-${idx}`}>
            {idx > 0 && (
              <ChevronRight
                size={14}
                className={isDark ? 'text-white/40' : 'text-slate-400'}
              />
            )}
            {isLast || !item.href ? (
              <span
                className={cn(
                  'font-semibold truncate',
                  isDark ? 'text-emerald-300' : 'text-[#004428]'
                )}
              >
                {item.label}
              </span>
            ) : (
              <Link
                href={item.href}
                className={cn(
                  'transition-colors',
                  isDark ? 'hover:text-emerald-400' : 'hover:text-[#004428]'
                )}
              >
                {item.label}
              </Link>
            )}
          </React.Fragment>
        );
      })}
    </nav>
  );
};
