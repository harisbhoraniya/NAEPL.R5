'use client';
import React, { useState } from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { cn } from '@/lib/utils';
import { GridPattern } from '@/components/ui/grid-pattern';
import { Breadcrumb } from '@/components/Breadcrumb';

interface ProductItem {
  id: string;
  title: string;
  brandTag?: string;
  category: string;
  badge: string;
  desc: string;
  image: string;
  link: string;
}

// Product catalog with descriptive product naming per client instructions.
// Brand names are retained only as secondary identifiers.
const productCatalog: ProductItem[] = [
  {
    id: 'stainless-steel-cable-ties',
    title: 'Stainless Steel Cable Ties',
    brandTag: 'N-LOC Series',
    category: 'STAINLESS STEEL CABLE TIES',
    badge: 'BALL LOCK & LADDER TIES',
    desc: 'High-strength self-locking, ladder, spring type and releasable stainless steel cable ties in SS 304 & 316, engineered for secure fastening and reliable performance in demanding environments.',
    image: '/assets/nloc/nloc_overview_lineup.jpg',
    link: '/products/n-loc',
  },
  {
    id: 'cable-marker-tags',
    title: 'Cable Marker Tags & Identification Systems',
    brandTag: 'N-LOC Series',
    category: 'IDENTIFICATION SYSTEMS',
    badge: 'CARRIER STRIPS & MARKER PLATES',
    desc: 'Stainless steel cable marker tags, modular carrier strips, and raised alphanumeric characters engineered for permanent asset identification in harsh industrial environments.',
    image: '/assets/nloc/cable_marker_tags_overview.jpg',
    link: '/products/cable-marker-tags',
  },  
  {
    id: 'cable-cleats',
    title: 'Cable Cleats & Accessories',
    brandTag: 'Power Accessories',
    category: 'POWER CABLE ACCESSORIES',
    badge: 'IEC 61914 CERTIFIED',
    desc: 'Precision-engineered cable cleats designed to provide secure cable retention and withstand short-circuit forces up to 180 kA, ensuring dependable support for single and trefoil power cable installations.',
    image: '/assets/featured_products/featured_cable_cleats.webp',
    link: '/products/cable-cleat',
  },
  {
    id: 'electrical-lugs',
    title: 'Electrical Lugs & Terminals',
    brandTag: 'LUGX Series',
    category: 'ELECTRICAL LUGS & TERMINALS',
    badge: 'HIGH CONDUCTIVITY COPPER / AL',
    desc: 'Precision-manufactured copper, aluminium and bi-metallic cable lugs, ring terminals and electrical connectors engineered for secure connections and efficient power transmission.',
    image: '/assets/lugx/lugx_overview_lineup.jpg',
    link: '/products/lugx',
  },
  {
    id: 'junction-boxes',
    title: 'Electrical Enclosures & Junction Boxes',
    brandTag: 'LINKBOX Series',
    category: 'ENCLOSURES & JUNCTION BOXES',
    badge: 'IP66 / IP68 WEATHERPROOF',
    desc: 'Robust electrical enclosures manufactured in die-cast aluminium, stainless steel and mild steel, designed to safeguard electrical connections against harsh industrial and environmental conditions.',
    image: '/assets/featured_products/featured_link_box.webp',
    link: '/products/link-box',
  },
  {
    id: 'cnc-machined-components',
    title: 'CNC Machined Components',
    brandTag: 'Precision Turning & Milling',
    category: 'PRECISION ENGINEERING',
    badge: 'MICRON TOLERANCE MACHINING',
    desc: 'Precision CNC-turned, milled and drilled components manufactured in copper, stainless steel, aluminium and chrome steel, tailored to customer drawings and specifications.',
    image: '/assets/featured_products/featured_cnc_machined_components.jpg',
    link: '/products/cnc-machine-component',
  },
  {
    id: 'press-parts',
    title: 'Sheet Metal Press Parts & Banding Solutions',
    brandTag: 'Stamping & Banding',
    category: 'SHEET METAL COMPONENTS',
    badge: 'PROGRESSIVE DIE STAMPING',
    desc: 'Precision-stamped, progressive-tool and sheet metal components, including pressed parts, stainless steel banding straps and buckles, manufactured for demanding industrial applications.',
    image: '/assets/sheet_metal/sheet_metal_press_parts_banding_showcase.jpg',
    link: '/products/sheet-metal-press-parts',
  },
];

const ProductsPage: React.FC = () => {
  const [mousePos, setMousePos] = useState({ x: 50, y: 50 });
  const [isHovered, setIsHovered] = useState(false);

  const handleHeroMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setMousePos({ x, y });
  };

  return (
    <main className="bg-[#fbfbfa] min-h-screen text-[#1a1a1a]">
      {/* ── 1. Hero Banner Section (Interactive Hover Spotlight + MagicUI GridPattern) ── */}
      <section
        onMouseMove={handleHeroMouseMove}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        className="group relative w-full min-h-[300px] sm:min-h-[340px] md:min-h-[40vh] lg:min-h-[44vh] flex items-end bg-gradient-to-br from-[#eef5f0] via-[#f9fbfa] to-[#f7eff2] overflow-hidden border-b border-slate-200/80"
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
        <div className="relative z-10 max-w-[1240px] mx-auto px-4 sm:px-8 md:px-12 py-8 sm:py-10 md:py-12 w-full">
          <Breadcrumb items={[{ label: 'Home', href: '/' }, { label: 'Products' }]} />
          {/* Eyebrow */}
          <p className="text-[12px] sm:text-[13px] font-bold text-[#004428] tracking-[0.14em] uppercase mb-4 sm:mb-5 flex items-center gap-2.5">
            <span className="inline-block w-5 h-[1.5px] bg-[#004428]" />
            PRECISION ENGINEERING • INDUSTRIAL SOLUTIONS
          </p>

          {/* Headline */}
          <h1 className="text-3xl sm:text-5xl md:text-[54px] lg:text-[58px] font-bold text-slate-900 tracking-tight leading-[1.1] mb-5 sm:mb-6">
            Where Precision Meets <span className="text-[#004428]">Performance.</span>
          </h1>

          {/* Subtitle */}
          <p className="text-sm sm:text-base md:text-[16.5px] text-slate-600 font-normal leading-relaxed max-w-[620px] mb-8">
            From concept to component, we deliver reliable engineering solutions built for demanding industrial applications.
          </p>
        </div>
      </section>

      {/* ── 2. Main Section Header & Products Grid ── */}
      <section className="py-12 sm:py-16 md:py-20 pb-16 sm:pb-24">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 md:gap-10 mb-10 sm:mb-14 pb-6 sm:pb-7 border-b border-slate-200">
            <div>
              <p className="text-[11px] font-semibold text-[#004428] tracking-[0.16em] uppercase mb-3 flex items-center gap-2.5">
                <span className="inline-block w-5 h-[1.5px] bg-[#004428]" />
                Industrial Engineering Catalog
              </p>
              <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-[44px] font-medium text-slate-900 leading-[1.2] tracking-tight m-0">
                Engineered for <br className="hidden sm:inline" />
                <span className="text-[#8c2442]">Demanding</span> Applications
              </h2>
            </div>
            <div>
              <p className="max-w-[480px] text-[14px] sm:text-[15px] font-normal text-slate-500 leading-relaxed m-0">
                Every product in our catalog is engineered to perform — manufactured from verified materials, built to tight tolerances, and backed by ISO 9001:2015 quality standards.
              </p>
            </div>
          </div>

          {/* Responsive Card Grid with Descriptive Product Naming */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {productCatalog.map((product) => (
              <Link
                key={product.id}
                id={product.id}
                href={product.link}
                className={`group scroll-mt-24 bg-white border border-slate-200 rounded-2xl overflow-hidden flex flex-col transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_20px_40px_-12px_rgba(15,23,42,0.12)] hover:border-[#004428]/40 cursor-pointer block no-underline ${
                  product.id === 'press-parts'
                    ? 'md:col-span-2 md:justify-self-center md:w-full md:max-w-[420px] lg:col-span-1 lg:col-start-2 lg:max-w-none'
                    : ''
                }`}
              >
                {/* Image Container */}
                <div className="relative h-[190px] sm:h-[220px] bg-slate-50/60 overflow-hidden rounded-t-2xl border-b border-slate-100 flex items-center justify-center p-4">
                  <img
                    src={product.image}
                    alt={product.title}
                    className="w-full h-full object-contain transition-transform duration-500 group-hover:scale-105"
                    loading="lazy"
                  />
                </div>

                {/* Card Body */}
                <div className="p-5 sm:p-6 flex flex-col flex-1">
                  <div className="flex items-center justify-between mb-1.5 gap-2">
                    <span className="text-[10px] sm:text-[10.5px] font-bold tracking-wider text-slate-400 uppercase truncate">
                      {product.category}
                    </span>
                    {product.brandTag && (
                      <span className="text-[10px] font-semibold text-[#004428] bg-emerald-50 px-2 py-0.5 rounded shrink-0">
                        {product.brandTag}
                      </span>
                    )}
                  </div>

                  <h3 className="text-[18px] sm:text-[20px] font-bold text-slate-900 tracking-tight m-0 mb-3 group-hover:text-[#004428] transition-colors">
                    {product.title}
                  </h3>
                  <div className="w-7 h-[2px] bg-slate-200 mb-4 sm:mb-5 transition-all duration-300 group-hover:w-11 group-hover:bg-[#8c2442]" />

                  <p className="text-[13px] text-slate-500 font-normal leading-relaxed mb-6">
                    {product.desc}
                  </p>

                  <div className="mt-auto inline-flex items-center gap-2 text-[12px] sm:text-[12.5px] font-bold tracking-wider text-[#8c2442] uppercase transition-all duration-200 group-hover:gap-3 group-hover:text-[#5c182c]">
                    <span>EXPLORE PRODUCTS</span>
                    <ArrowRight size={14} className="transition-transform duration-200 group-hover:translate-x-1" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── 3. Bottom Custom Solutions CTA Section ── */}
      <section className="relative w-full bg-[#111317] overflow-hidden before:content-[''] before:absolute before:top-0 before:left-0 before:w-full before:h-[2.5px] before:bg-gradient-to-r before:from-[#004428] before:via-[#065f46] before:to-[#8c2442] before:z-10">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-10 sm:py-14 md:py-[72px] flex flex-col md:flex-row items-start md:items-center justify-between gap-6 sm:gap-8 md:gap-12">
          <div className="max-w-[580px]">
            <span className="block text-[12.5px] sm:text-[13.5px] font-normal text-[#8b96a5] mb-2 sm:mb-3">Custom Solutions</span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-[42px] font-medium text-white mb-3 sm:mb-4 leading-tight tracking-tight">
              Need a Custom Solution?
            </h2>
            <p className="text-[13.5px] sm:text-[14.5px] text-slate-400 max-w-[480px] leading-relaxed m-0">
              We engineer directly to customer CAD drawings, samples, and specifications. Share your requirements and our technical team will respond promptly.
            </p>
          </div>
          <div className="shrink-0 w-full sm:w-auto">
            <Link
              href="/contact"
              className="group inline-flex items-center gap-3 bg-transparent text-white border border-white/20 rounded-lg py-3 sm:py-3.5 px-6 sm:px-7 text-[12px] sm:text-[12.5px] font-semibold tracking-wider uppercase transition-all duration-200 hover:border-white hover:bg-white/10 w-full sm:w-auto justify-center"
            >
              <span>REQUEST PRODUCT DETAILS</span>
              <span className="text-[15px] transition-transform duration-200 group-hover:translate-x-1">→</span>
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
};

export default ProductsPage;
