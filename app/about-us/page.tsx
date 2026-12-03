'use client';
import React, { useState } from 'react';
import Link from 'next/link';
import {
  CheckCircle2,
  ArrowRight,
  ShieldCheck,
  Cpu,
  Users,
  TrendingUp,
  Award,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { GridPattern } from '@/components/ui/grid-pattern';
import { Breadcrumb } from '@/components/Breadcrumb';

interface ValueItem {
  icon: React.ReactNode;
  title: string;
  desc: string;
}

const values: ValueItem[] = [
  {
    icon: <Users size={24} />,
    title: 'Customer First',
    desc: 'Every decision centers on delivering value, responsiveness, and tailored manufacturing support to our clients.',
  },
  {
    icon: <ShieldCheck size={24} />,
    title: 'Quality Excellence',
    desc: 'Uncompromising standards and rigorous quality inspection at every single stage of production.',
  },
  {
    icon: <Cpu size={24} />,
    title: 'Innovation & Engineering',
    desc: 'Continuously evolving our processes, advanced CNC machinery, and technical capabilities.',
  },
  {
    icon: <Award size={24} />,
    title: 'Reliability & Commitment',
    desc: 'Dependable long-term partnerships built on consistent trust, transparency, and verified performance.',
  },
  {
    icon: <TrendingUp size={24} />,
    title: 'Continuous Improvement',
    desc: 'Kaizen mindset and defect-prevention methodologies embedded across all manufacturing operations.',
  },
  {
    icon: <CheckCircle2 size={24} />,
    title: 'Timely Delivery & Quality Materials',
    desc: 'Committed to reliable, on-time delivery schedules while sourcing and supplying certified, high-grade materials for lasting performance.',
  },
];

const strengths = [
  'Built to Deliver',
  'Strong In-House Manufacturing Capabilities',
  'Standardized Packaging & Export Logistics',
  'Flexible Batch & Volume Production',
  'Cost-Effective Manufacturing Solutions',
  'Export-Oriented Quality Standards',
  'Quality Assurance & Inspection',
  'Tailored Manufacturing Solutions to Meet Customer Requirements',
];

interface BrandItem {
  id: string;
  name: string;
  tag: string;
  desc: string;
  img: string;
  link: string;
}

// Brand list - "Proprietary" removed from headings and identifiers per client feedback
const brands: BrandItem[] = [
  {
    id: 'n-loc',
    name: 'N-LOC',
    tag: 'STAINLESS STEEL CABLE TIES',
    desc: 'High-strength self-locking, ladder, spring type and releasable stainless steel cable ties in SS 304 & 316, engineered for secure fastening and reliable performance in demanding environments.',
    img: '/assets/logo_nloc.webp',
    link: '/products/n-loc',
  },
  {
    id: 'lugx',
    name: 'LUGX',
    tag: 'ELECTRICAL LUGS & TERMINALS',
    desc: 'Precision-manufactured copper, aluminium and bi-metallic cable lugs, ring terminals and electrical connectors engineered for secure connections and efficient power transmission.',
    img: '/assets/logo_lugx.webp',
    link: '/products/lugx',
  },
  {
    id: 'link-box',
    name: 'LINKBOX',
    tag: 'ELECTRICAL ENCLOSURES & JUNCTION BOXES',
    desc: 'Robust electrical enclosures manufactured in die-cast aluminium, stainless steel and mild steel, designed to safeguard electrical connections against harsh industrial and environmental conditions.',
    img: '/assets/logo_linkbox.webp',
    link: '/products/link-box',
  },
];

const AboutPage: React.FC = () => {
  const [mousePos, setMousePos] = useState({ x: 50, y: 50 });
  const [isHovered, setIsHovered] = useState(false);

  const handleHeroMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setMousePos({ x, y });
  };

  return (
    <main className="w-full bg-white text-[#1a1a1a] overflow-x-hidden">
      {/* ── 1. Hero Banner Section (Interactive Hover Spotlight + MagicUI GridPattern) ── */}
      <section
        onMouseMove={handleHeroMouseMove}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        className="group relative w-full flex items-center bg-gradient-to-br from-[#eef5f0] via-[#f9fbfa] to-[#f7eff2] overflow-hidden border-b border-slate-200/80"
      >
        {/* Background GridPattern + Interactive Hover Spotlight */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <div className="absolute -top-28 -right-24 w-[520px] h-[520px] rounded-full bg-[radial-gradient(circle,rgba(0,68,40,0.10)_0%,transparent_70%)] transition-transform duration-700 group-hover:scale-110" />
          <div className="absolute -bottom-28 -left-24 w-[460px] h-[460px] rounded-full bg-[radial-gradient(circle,rgba(140,36,66,0.09)_0%,transparent_70%)] transition-transform duration-700 group-hover:scale-110" />

          {/* Interactive Cursor Spotlight Glow on Hover */}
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

        {/* Banner Content */}
        <div className="relative z-10 max-w-[1240px] mx-auto px-4 sm:px-8 md:px-12 py-6 sm:py-8 md:py-9 w-full">
          <Breadcrumb items={[{ label: 'Home', href: '/' }, { label: 'About Us' }]} />
          {/* Eyebrow */}
          <p className="text-[12px] sm:text-[13px] font-bold text-[#004428] tracking-[0.14em] uppercase mb-4 sm:mb-5 flex items-center gap-2.5">
            <span className="inline-block w-5 h-[1.5px] bg-[#004428]" />
            About Us · N Gandhi Advance Engineering Pvt. Ltd.
          </p>

          {/* Headline */}
          <h1 className="text-3xl sm:text-5xl md:text-[54px] lg:text-[58px] font-bold text-slate-900 tracking-tight leading-[1.1] mb-5 sm:mb-6 whitespace-pre-line">
            Engineering Excellence.{'\n'}
            <span className="text-[#004428]">Trusted Quality.</span>{' '}
            <span className="text-[#8c2442]">Global Reach.</span>
          </h1>

          {/* Subtitle */}
          <p className="max-w-[800px] text-sm sm:text-base md:text-[16.5px] font-normal text-slate-600 leading-relaxed mb-2">
            The engineering division of N. Gandhi Group, N Gandhi Advance Engineering Private Limited (NAEPL), specialises in precision manufacturing and engineered industrial solutions. Its product portfolio includes cable management systems, electrical connectivity solutions, junction boxes and enclosures, CNC-machined components, and sheet metal press parts, serving diverse industrial sectors and customers across global markets.
          </p>
        </div>
      </section>

      {/* ── 2. Our Brands Section (Heading: "Our Brands", word "Proprietary" removed) ── */}
      <section className="py-16 sm:py-20 bg-[#f8f8f7] border-b border-[#e8e8e8]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 md:px-8">
          {/* Section Header */}
          <div className="mb-10 sm:mb-12 pb-5 border-b border-[#e8e8e8]">
            <p className="text-[11px] font-semibold text-[#004428] tracking-[0.18em] uppercase mb-2 flex items-center gap-2.5">
              <span className="inline-block w-5 h-[1.5px] bg-[#004428]" />
              Product Portfolio
            </p>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-medium text-[#1a1a1a] tracking-tight">
              Our <span className="text-[#004428]">Brands</span>
            </h2>
          </div>

          {/* 3 Brand Boxes */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
            {brands.map((brand) => (
              <Link
                key={brand.id}
                href={brand.link}
                className="group bg-white border border-[#e2e8f0] rounded-xl overflow-hidden flex flex-col shadow-[0_2px_12px_rgba(0,0,0,0.04)] hover:shadow-[0_12px_32px_rgba(0,68,40,0.10)] hover:border-[#004428]/40 hover:-translate-y-1 transition-all duration-300"
              >
                {/* Brand Logo Container */}
                <div className="h-[190px] sm:h-[220px] bg-slate-50/70 border-b border-slate-100 flex items-center justify-center p-2 sm:p-3 overflow-hidden">
                  <img
                    src={brand.img}
                    alt={brand.name}
                    className="w-full h-full object-contain transition-transform duration-300 group-hover:scale-105"
                    loading="lazy"
                  />
                </div>

                {/* Brand Details */}
                <div className="p-5 sm:p-6 flex flex-col flex-1">
                  <span className="text-[10px] sm:text-[10.5px] font-bold tracking-[0.14em] text-[#8c2442] uppercase mb-1.5">
                    {brand.tag}
                  </span>
                  <h3 className="text-lg sm:text-[20px] font-bold text-slate-900 tracking-tight mb-2.5 group-hover:text-[#004428] transition-colors">
                    {brand.name}
                  </h3>
                  <div className="w-7 h-[2px] bg-slate-200 mb-3.5 transition-all duration-300 group-hover:w-11 group-hover:bg-[#004428]" />
                  <p className="text-[13px] sm:text-[13.5px] font-light text-slate-600 leading-relaxed mb-5 flex-1">
                    {brand.desc}
                  </p>
                  <div className="mt-auto inline-flex items-center gap-2 text-[12px] font-bold tracking-wider text-[#004428] uppercase transition-all duration-200 group-hover:gap-3">
                    <span>Explore Products</span>
                    <ArrowRight size={14} className="transition-transform duration-200 group-hover:translate-x-0.5" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── 3. Core Values Section (Redesigned as Premium Corporate Grid) ── */}
      <section className="py-16 sm:py-24 bg-white border-b border-[#e8e8e8]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 md:px-8">
          <div className="max-w-[680px] mb-12 sm:mb-16">
            <p className="text-[11px] font-semibold text-[#004428] tracking-[0.16em] uppercase mb-3 flex items-center gap-2.5">
              <span className="inline-block w-5 h-[1.5px] bg-[#004428]" />
              Core Values
            </p>
            <h2 className="text-3xl sm:text-4xl lg:text-[46px] font-medium text-[#1a1a1a] leading-[1.15] tracking-tight mb-4">
              What <span className="text-[#8c2442]">Guides</span> Us
            </h2>
            <p className="text-[14.5px] sm:text-base font-light text-[#6b6b6b] leading-relaxed m-0">
              Our principles form the foundation of our engineering integrity, customer partnerships, and global manufacturing delivery.
            </p>
          </div>

          {/* Premium Corporate Cards Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {values.map((v) => (
              <div
                key={v.title}
                className="group relative bg-[#fbfbfa] border border-[#e8e8e8] rounded-2xl p-7 sm:p-8 flex flex-col justify-between transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_20px_48px_rgba(0,68,40,0.10)] hover:border-[#004428]/30 overflow-hidden"
              >
                {/* Top Expanding Brand Gradient Line */}
                <span className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-[#004428] to-[#8c2442] scale-x-0 origin-left transition-transform duration-300 group-hover:scale-x-100" />

                <div>
                  {/* Icon Container */}
                  <div className="mb-6">
                    <div className="w-12 h-12 rounded-xl bg-[#004428]/10 text-[#004428] flex items-center justify-center transition-all duration-300 group-hover:bg-[#8c2442]/10 group-hover:text-[#8c2442] group-hover:scale-110">
                      {v.icon}
                    </div>
                  </div>

                  {/* Heading */}
                  <h3 className="text-lg sm:text-[20px] font-semibold text-[#1a1a1a] tracking-tight mb-3 group-hover:text-[#004428] transition-colors">
                    {v.title}
                  </h3>

                  {/* Description */}
                  <p className="text-[13.5px] sm:text-[14px] font-light text-[#6b6b6b] leading-relaxed m-0">
                    {v.desc}
                  </p>
                </div>

                {/* Bottom subtle indicator line */}
                <div className="w-6 h-[2px] bg-slate-200 mt-6 transition-all duration-300 group-hover:w-12 group-hover:bg-[#004428]" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── 4. Our Strength Section ── */}
      <section className="py-16 sm:py-24 bg-[#f8f8f7]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 md:px-8">
          <div className="max-w-[680px] mx-auto text-center mb-10 sm:mb-12">
            <p className="text-[11px] font-semibold text-[#004428] tracking-[0.16em] uppercase mb-3 flex items-center justify-center gap-2.5">
              <span className="inline-block w-5 h-[1.5px] bg-[#004428]" />
              Why NAEPL
              <span className="inline-block w-5 h-[1.5px] bg-[#004428]" />
            </p>
            <h2 className="text-3xl sm:text-4xl lg:text-[44px] font-medium text-[#1a1a1a] leading-[1.18] tracking-tight mb-4">
              Our <span className="text-[#004428]">Strength</span>
            </h2>
            <p className="text-[14.5px] sm:text-base font-light text-[#6b6b6b] leading-relaxed m-0">
              Key advantages and proven capabilities that set our precision manufacturing apart.
            </p>
          </div>

          {/* 4 Points Left & 4 Points Right */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5 max-w-[1100px] mx-auto">
            {/* Left 4 Points */}
            <div className="flex flex-col gap-3.5">
              {strengths.slice(0, 4).map((s, idx) => (
                <div
                  key={s}
                  className="group flex items-center gap-3.5 p-4 sm:p-4.5 rounded-xl border border-slate-200/80 bg-white transition-all duration-200 hover:border-[#004428]/40 hover:shadow-sm hover:translate-x-1.5 cursor-default"
                >
                  <span className="w-7 h-7 rounded-lg bg-[#004428]/10 text-[#004428] font-bold text-xs flex items-center justify-center transition-all duration-300 group-hover:bg-[#004428] group-hover:text-white shrink-0">
                    {idx + 1}
                  </span>
                  <span className="text-[14px] sm:text-[15px] font-medium text-[#1a1a1a]">
                    {s}
                  </span>
                </div>
              ))}
            </div>

            {/* Right 4 Points */}
            <div className="flex flex-col gap-3.5">
              {strengths.slice(4, 8).map((s, idx) => (
                <div
                  key={s}
                  className="group flex items-center gap-3.5 p-4 sm:p-4.5 rounded-xl border border-slate-200/80 bg-white transition-all duration-200 hover:border-[#004428]/40 hover:shadow-sm hover:translate-x-1.5 cursor-default"
                >
                  <span className="w-7 h-7 rounded-lg bg-[#004428]/10 text-[#004428] font-bold text-xs flex items-center justify-center transition-all duration-300 group-hover:bg-[#004428] group-hover:text-white shrink-0">
                    {idx + 5}
                  </span>
                  <span className="text-[14px] sm:text-[15px] font-medium text-[#1a1a1a]">
                    {s}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── 6. CTA Banner Section ── */}
      <section className="py-16 sm:py-24 bg-white border-t border-[#e8e8e8]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 md:px-8">
          <div className="relative bg-[#f8f8f7] border border-[#e8e8e8] rounded-2xl p-8 sm:p-12 md:p-16 flex flex-col md:flex-row justify-between items-start md:items-center gap-8 overflow-hidden transition-all duration-300 hover:shadow-[0_24px_56px_rgba(0,68,40,0.10)] hover:border-[#004428]/30">
            {/* Top 3px Gradient Line */}
            <div className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-[#004428] to-[#8c2442]" />

            <div>
              <h2 className="text-2xl sm:text-3xl md:text-[38px] font-medium text-[#1a1a1a] tracking-tight mb-3">
                Partner with proven <span className="text-[#004428]">industrial manufacturing expertise</span>
              </h2>
              <p className="text-[14.5px] sm:text-base font-light text-[#6b6b6b]">
                Decades of engineering rigor, backed by the strength of the <span className="text-[#8c2442] font-semibold">N Gandhi Group</span>.
              </p>
            </div>

            <Link
              href="/contact"
              className="group relative inline-flex items-center gap-2.5 bg-[#1a1a1a] border border-[#1a1a1a] text-white px-8 py-4 rounded text-[13.5px] sm:text-[14.5px] font-medium tracking-wider uppercase transition-all duration-300 overflow-hidden hover:shadow-[0_12px_32px_rgba(0,68,40,0.35)] hover:-translate-y-0.5 shrink-0 w-full sm:w-auto justify-center"
            >
              <span className="absolute inset-0 bg-gradient-to-r from-[#004428] to-[#8c2442] opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <span className="relative z-10">Contact Us Today</span>
              <ArrowRight size={15} className="relative z-10 transition-transform duration-200 group-hover:translate-x-1" />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
};

export default AboutPage;
