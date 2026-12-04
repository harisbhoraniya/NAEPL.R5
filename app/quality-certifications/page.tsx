'use client';
import React, { useState } from 'react';
import Link from 'next/link';
import { cn } from '@/lib/utils';
import { GridPattern } from '@/components/ui/grid-pattern';
import { Breadcrumb } from '@/components/Breadcrumb';
import {
  ShieldCheck,
  CheckCircle2,
  Award,
  FileCheck,
  FileCheck2,
  Microscope,
  Flame,
  Gauge,
  Layers,
  ArrowRight,
  Download,
  Building2,
  CheckSquare
} from 'lucide-react';
import { TrustRow } from '@/components/TrustRow';
import TiltedCard, { TiltedCardLayer } from '@/components/TiltedCard';

const QualityCertificationsPage: React.FC = () => {
  const [mousePos, setMousePos] = useState({ x: 50, y: 50 });
  const [isHovered, setIsHovered] = useState(false);
  const [showCertModal, setShowCertModal] = useState(false);

  const handleHeroMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setMousePos({ x, y });
  };
  const certifications = [
    {
      id: 'iso-9001',
      title: 'ISO 9001:2015 Certified QMS',
      authority: 'Quality Management Systems Certification',
      badge: 'Certified',
      scope:
        'Design, precision manufacturing, and global supply of Stainless Steel Cable Management Systems (N-LOC), Electrical Enclosures & Junction Boxes (LINKBOX), Cable Lugs & Terminals (LUGX), CNC Machined Components, and Sheet Metal Solutions.',
      highlights: [
        'Systematic Quality Control at every production milestone',
        'Annual third-party surveillance and continuous audits',
        'Standard Operating Procedures (SOP) across all machine lines',
        'Comprehensive root-cause analysis and CAPA tracking',
      ],
    },
    {
      id: 'duns-registered',
      title: 'D-U-N-S® Registered Organization',
      authority: 'Dun & Bradstreet Global Database',
      badge: 'Verified Credibility',
      scope:
        'Internationally recognized business credential authenticating commercial legitimacy, corporate governance, financial reliability, and cross-border export transparency for global procurement partners.',
      highlights: [
        'Global supply chain transparency and verified authenticity',
        'Seamless onboarding for multinational EPCs and defense contractors',
        'Rigorous corporate compliance and ethical standards',
      ],
    },
    {
      id: 'make-in-india',
      title: 'Make in India (MII) Compliant',
      authority: 'Government of India Industrial Initiative',
      badge: '100% Indigenous',
      scope:
        'Full domestic value-addition manufacturing setup empowering critical national infrastructure projects across Railways, Metro Rail, Renewable Solar/Wind, Power Transmission, and Naval Defense.',
      highlights: [
        'High indigenous value addition in materials and processing',
        'Direct compliance with public procurement order preferences',
        'Self-reliant engineering manufacturing ecosystem',
      ],
    },
    {
      id: 'rohs-reach',
      title: 'RoHS & REACH Material Compliance',
      authority: 'International Environmental Directives',
      badge: 'Green Engineering',
      scope:
        'All raw materials—including austenitic stainless steel (AISI 304/316L), electrolytic copper, CRCA steel, and polyester coatings—are tested to be 100% lead-free, non-toxic, and halogen-free.',
      highlights: [
        'Safe for enclosed transit, rolling stock, and offshore platforms',
        'Zero hazardous substances in compliance with EU directives',
        'Environment-friendly surface finishing and passivation',
      ],
    },
  ];

  const inspectionStages = [
    {
      step: '01',
      stage: 'Incoming Material Inspection',
      desc: 'Verification of material grade, quantity, identification, dimensions and supplier documents, as applicable.',
    },
    {
      step: '02',
      stage: 'In-Process Inspection',
      desc: 'Checks at defined manufacturing stages to monitor dimensions, workmanship and relevant process parameters.',
    },
    {
      step: '03',
      stage: 'Final Inspection',
      desc: 'Dimensional and visual checks against approved drawings, specifications and inspection requirements.',
    },
    {
      step: '04',
      stage: 'Packing & Dispatch Verification',
      desc: 'Verification of product identification, quantity, packing condition and required dispatch documents.',
    },
  ];

  const inspectionInstruments = [
    {
      title: 'Tensile & Crushing Load Testing Machine',
      image: '/assets/quality/tensile_load_testing_machine.jpg',
      desc: "Used for tensile and compression/crushing load testing, subject to the machine's verified configuration and capacity.",
    },
    {
      title: 'Digital Hardness Tester',
      image: '/assets/quality/digital_hardness_tester.jpg',
      desc: 'Used to assess material hardness using the applicable test method, indenter, load and scale.',
    },
    {
      title: 'Precision Surface Plate',
      image: '/assets/quality/precision_surface_plate.jpg',
      desc: 'A precision reference surface for dimensional inspection, checking and measurement set-ups.',
    },
    {
      title: 'Slip Gauge Set',
      image: '/assets/quality/slip_gauge_set.jpg',
      desc: 'Precision gauge blocks used as dimensional references and for setting or checking measuring instruments.',
    },
    {
      title: 'Surface Roughness Tester',
      image: '/assets/quality/surface_roughness_tester.jpg',
      desc: 'Used to evaluate surface texture/roughness parameters as required by the drawing or specification.',
    },
    {
      title: 'Surface Roundness Tester',
      image: '/assets/quality/surface_roundness_tester.jpg',
      desc: "Used to assess roundness and related form characteristics of components, subject to the instrument's measurement capability.",
    },
    {
      title: 'Digital Height Gauge',
      image: '/assets/quality/digital_height_gauge.jpg',
      desc: 'Used to measure and compare vertical dimensions and heights during dimensional inspection.',
    },
    {
      title: 'Digital Vernier Caliper (0–150 mm)',
      image: '/assets/quality/digital_vernier_caliper_mitutoyo.jpg',
      desc: 'Used for measuring external, internal and depth dimensions of components.',
    },
    {
      title: 'Vision Optical Measurement Machine',
      image: '/assets/quality/vision_optical_measurement_machine.jpg',
      desc: 'Used for non-contact dimensional measurement and optical inspection of component features.',
    },
  ];

  const excellenceMethods = [
    {
      method: 'Kaizen – Continuous Improvement',
      desc: 'Small, ongoing improvements involving employees to improve quality, safety, delivery, cost and productivity.',
    },
    {
      method: '5S Workplace Organisation',
      desc: 'Sort, Set in Order, Shine, Standardise and Sustain to maintain organised, clean and efficient work areas.',
    },
    {
      method: 'PDCA – Plan, Do, Check, Act',
      desc: 'A structured cycle for planning improvements, testing them, reviewing outcomes and standardising successful changes.',
    },
    {
      method: 'RCA – Root Cause Analysis',
      desc: 'Structured investigation of defects and process issues using tools such as 5 Why and cause-and-effect analysis.',
    },
    {
      method: 'Corrective Action',
      desc: 'Addressing non-conformities, investigating causes, implementing action and checking effectiveness.',
    },
    {
      method: 'FIFO & Traceability',
      desc: 'First-In, First-Out material movement and batch/lot identification to support stock rotation and traceability.',
    },
  ];

  return (
    <main className="w-full bg-[#fcfcfd] text-[#111827]">
      {/* ── 1. Hero Banner (Interactive Hover Spotlight + MagicUI GridPattern) ── */}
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

        {/* Hero Content */}
        <div className="relative z-10 max-w-[1240px] mx-auto px-4 sm:px-8 md:px-12 py-6 sm:py-8 md:py-9 w-full">
          <Breadcrumb items={[{ label: 'Home', href: '/' }, { label: 'Quality & Certifications' }]} />
          <p className="text-[12px] sm:text-[13px] font-bold text-[#004428] tracking-[0.16em] uppercase mb-3 sm:mb-4 flex items-center gap-2.5">
            <span className="inline-block w-5 h-[1.5px] bg-[#004428]" />
            N GANDHI ADVANCE ENGINEERING · QUALITY MANAGEMENT SYSTEM
          </p>

          <h1 className="text-3xl sm:text-5xl md:text-[54px] lg:text-[58px] font-bold text-slate-900 tracking-tight leading-[1.1] mb-4 sm:mb-5">
            Certified Engineering Rigor. <br className="hidden sm:inline" />
            <span className="text-[#004428]">Zero-Defect</span>{' '}
            <span className="text-[#8c2442]">Commitment.</span>
          </h1>

          <p className="text-sm sm:text-base md:text-[16.5px] text-slate-600 font-normal leading-relaxed max-w-[660px] mb-2">
            Manufactured under certified ISO 9001:2015 quality management systems, D-U-N-S® registered credibility, and rigorous in-house metallurgical and dimensional inspection labs.
          </p>
        </div>
      </section>

      {/* ── 2. Quality Policy Statement ── */}
      <section className="py-12 sm:py-16 bg-white border-b border-slate-200">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          <div className="max-w-[850px]">
            <span className="text-[11px] font-bold tracking-[0.16em] uppercase text-[#004428] block mb-2">
              CORPORATE QUALITY POLICY · N GANDHI GROUP
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight mb-4">
              Precision Without Compromise across Every Component We Deliver
            </h2>
            <p className="text-[15px] sm:text-[16px] text-slate-600 leading-relaxed border-l-2 border-[#004428] pl-4">
              At N Gandhi Advance Engineering Private Limited (NAEPL), quality is considered throughout the manufacturing process—from material receipt and production to inspection and final dispatch. Our quality approach focuses on dimensional accuracy, consistent workmanship, reliable measurement practices and appropriate documentation.
            </p>
          </div>

          {/* ── Button above 4 cards on the right ── */}
          <div className="flex justify-end mt-8 mb-4">
            <button
              type="button"
              onClick={() => setShowCertModal(true)}
              className="inline-flex items-center gap-2 rounded-lg border border-[#004428]/25 bg-[#004428] px-4 py-2 text-[13px] font-semibold text-white shadow-sm transition-all hover:bg-[#00331e] cursor-pointer"
            >
              <FileCheck2 size={16} />
              View ISO 9001:2015 Certificate
            </button>
          </div>

          {/* ── 4 Liquid Glass 3D Flip Cards ── */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {[
                {
                  title: 'Make in India',
                  desc: 'Supporting Indian Manufacturing Excellence.',
                  image: '/assets/quality/make_in_india.jpg',
                },
                {
                  title: '100% PDI',
                  desc: 'Quality Verified Before Dispatch.',
                  image: '/assets/quality/pdi_verified.jpg',
                },
                {
                  title: 'ISO 9001:2015',
                  desc: 'Internationally Recognised Quality Management Standard.',
                  image: '/assets/quality/iso_9001_2015.jpg',
                },
                {
                  title: 'NABL Testing',
                  desc: 'Accredited Laboratory Testing Available on Request.',
                  image: '/assets/quality/nabl_testing.jpg',
                },
              ].map((card) => (
                <div
                  key={card.title}
                  className="group h-[220px] [perspective:1000px]"
                >
                  <div className="relative h-full w-full transition-transform duration-500 ease-out [transform-style:preserve-3d] group-hover:[transform:rotateY(180deg)]">
                    {/* Front: Liquid Glass Image Card */}
                    <div className="absolute inset-0 [backface-visibility:hidden] rounded-2xl border border-white/90 bg-white/75 backdrop-blur-md p-5 shadow-[0_8px_30px_rgba(15,23,42,0.06)] flex flex-col items-center justify-center overflow-hidden">
                      <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-white/70 via-transparent to-emerald-50/40" />
                      <div className="relative z-10 h-32 w-full flex items-center justify-center">
                        <img
                          src={card.image}
                          alt={card.title}
                          className="max-h-full max-w-full object-contain drop-shadow-sm"
                        />
                      </div>
                      <span className="relative z-10 mt-3 text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-400">
                        Hover for details
                      </span>
                    </div>

                    {/* Back: Liquid Glass Description Card */}
                    <div className="absolute inset-0 [backface-visibility:hidden] [transform:rotateY(180deg)] rounded-2xl border border-emerald-400/25 bg-gradient-to-br from-[#004428] via-[#063823] to-[#022416] backdrop-blur-xl p-6 text-white shadow-[0_14px_34px_rgba(0,68,40,0.28)] flex flex-col items-center justify-center text-center overflow-hidden">
                      <div className="pointer-events-none absolute -top-12 -right-12 h-32 w-32 rounded-full bg-white/10 blur-2xl" />
                      <div className="pointer-events-none absolute -bottom-12 -left-12 h-32 w-32 rounded-full bg-emerald-400/15 blur-2xl" />
                      <h3 className="relative z-10 text-[18px] font-bold tracking-tight text-white mb-2">
                        {card.title}
                      </h3>
                      <div className="relative z-10 w-8 h-[2px] bg-emerald-300/70 rounded-full mb-3" />
                      <p className="relative z-10 text-[13.5px] leading-relaxed text-emerald-50/90">
                        {card.desc}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
          </div>
        </div>
      </section>


      {/* ── 4. Quality Inspection Process ── */}
      <section className="py-14 sm:py-20 bg-white border-t border-slate-200">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          <div className="mb-10 sm:mb-12">
            <span className="text-[11px] font-bold tracking-[0.16em] uppercase text-[#004428] block mb-2">
              QUALITY INSPECTION PROCESS
            </span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-slate-900 tracking-tight">
              Four-Stage Quality Verification
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
            {inspectionStages.map((item) => (
              <div
                key={item.step}
                className="bg-slate-50 border border-slate-200 rounded-2xl p-6 hover:bg-white hover:border-[#004428]/40 hover:shadow-md transition-all duration-300"
              >
                <div className="text-3xl font-black text-[#004428]/20 mb-3">{item.step}</div>
                <h3 className="text-[16px] sm:text-[17px] font-bold text-slate-900 tracking-tight mb-2">
                  {item.stage}
                </h3>
                <p className="text-[13.5px] text-slate-600 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      {/* ── 3. Manufacturing Excellence & Continuous Improvement ── */}
      <section className="py-14 sm:py-20 bg-[#f8fafc] border-t border-slate-200">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          <div className="mb-10 sm:mb-12">
            <span className="text-[11px] font-bold tracking-[0.16em] uppercase text-[#004428] block mb-2">
              CONTINUAL IMPROVEMENT
            </span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-slate-900 tracking-tight">
              Manufacturing Excellence &amp; Continuous Improvement
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
            {excellenceMethods.map((item, idx) => (
              <div
                key={idx}
                className="bg-white border border-slate-200/90 rounded-xl p-5 flex items-start gap-3.5 hover:border-emerald-500/40 hover:bg-emerald-50/20 hover:shadow-sm transition-all duration-200"
              >
                <div className="w-8 h-8 rounded-lg bg-emerald-100/70 border border-emerald-200 text-[#004428] flex items-center justify-center shrink-0 mt-0.5">
                  <CheckCircle2 size={16} className="text-[#00663d]" />
                </div>
                <div>
                  <h3 className="text-[15.5px] font-bold text-slate-900 tracking-tight mb-1">
                    {item.method}
                  </h3>
                  <p className="text-[13px] text-slate-600 leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>


      {/* ── 5. Testing & Inspection Instruments ── */}
      <section className="py-14 sm:py-20 bg-[#f8fafc] border-t border-slate-200">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-10 sm:mb-12">
            <div>
              <span className="text-[11px] font-bold tracking-[0.16em] uppercase text-[#004428] block mb-2">
                QUALITY INSPECTION &amp; METROLOGY
              </span>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-slate-900 tracking-tight">
                Testing &amp; Inspection Instruments
              </h2>
            </div>
          </div>

          <div className="flex flex-wrap justify-center gap-6 sm:gap-7">
            {inspectionInstruments.map((inst, idx) => (
              <div
                key={idx}
                className="w-full sm:w-[calc(50%-0.875rem)] lg:w-[calc(33.333%-1.25rem)]"
              >
                <TiltedCard
                  imageSrc={inst.image}
                  altText={inst.title}
                  captionText={inst.title}
                  containerHeight="340px"
                  containerWidth="100%"
                  imageHeight="340px"
                  imageWidth="100%"
                  imageFit="contain"
                  rotateAmplitude={12}
                  scaleOnHover={1.04}
                  glare={0.25}
                  shadow={0.35}
                  radius={16}
                  showTooltip={false}
                >
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent pointer-events-none" />
                  <TiltedCardLayer depth={30}>
                    <div className="absolute left-5 bottom-4 right-5">
                      <h3 className="text-lg sm:text-[19px] font-bold text-white tracking-tight leading-snug m-0 mb-1 drop-shadow-md">
                        {inst.title}
                      </h3>
                      <p className="text-[12px] sm:text-[12.5px] text-white/85 leading-snug m-0 line-clamp-2 drop-shadow-sm">
                        {inst.desc}
                      </p>
                    </div>
                  </TiltedCardLayer>
                </TiltedCard>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── 6. Closing Action Banner (Tailored for Quality Page) ── */}
      <section className="py-12 sm:py-16 md:py-20 bg-gradient-to-br from-[#004428] via-[#00331e] to-[#0a110e] text-white">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="max-w-[680px]">
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 text-[11px] font-bold uppercase tracking-wider mb-3 border border-emerald-400/20">
                <CheckSquare size={13} />
                <span>Audits &middot; Client Witness &middot; Mill Certificates</span>
              </span>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-white mb-3">
                Need Quality Dossiers, MTCs, or Plant Audit Access?
              </h2>
              <p className="text-white/80 text-[14px] sm:text-[15px] leading-relaxed">
                Quality is not just an inspection at the end of production—it is built into every process. At NAEPL, we work towards precision, consistency and continuous improvement at every stage of manufacturing.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <Link
                href="/contact?subject=Audit%20and%20Quality%20Inquiry"
                className="inline-flex items-center gap-2 bg-white hover:bg-emerald-50 text-[#004428] font-bold px-7 py-3.5 rounded-xl text-[13px] sm:text-[14px] uppercase tracking-wide transition-all shadow-lg hover:shadow-xl hover:translate-y-[-1px]"
              >
                <span>Contact Quality Team</span>
                <ArrowRight size={15} />
              </Link>
            </div>
          </div>
        </div>
      </section>
      {/* ── ISO 9001:2015 Certificate Preview Modal ── */}
      {showCertModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 backdrop-blur-sm p-4"
          onClick={() => setShowCertModal(false)}
        >
          <div
            className="relative w-full max-w-3xl rounded-2xl bg-white shadow-2xl border border-slate-200 overflow-hidden flex flex-col max-h-[90vh]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-5 py-3.5 border-b border-slate-200 bg-slate-50">
              <div className="pr-4">
                <h3 className="text-[15px] font-bold text-slate-900">
                  Certified Quality. Precision in Every Product.
                </h3>
                <p className="text-[12px] text-slate-500 mt-0.5">
                  Manufactured under an ISO 9001:2015-certified Quality Management System, ensuring consistent quality, precision and reliability through stringent inspection and testing.
                </p>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <a
                  href="/assets/quality/ISO-9001-2015-Certificate.pdf"
                  download="NAEPL-ISO-9001-2015-Certificate.pdf"
                  className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-lg bg-[#004428] px-3.5 py-2 text-[12.5px] font-semibold text-white shadow-sm hover:bg-[#00331e] transition-colors"
                >
                  <Download size={14} />
                  Download PDF
                </a>
                <button
                  type="button"
                  onClick={() => setShowCertModal(false)}
                  aria-label="Close certificate preview"
                  className="whitespace-nowrap rounded-lg border border-slate-200 bg-white px-3 py-2 text-[12.5px] font-semibold text-slate-600 hover:bg-slate-100 cursor-pointer"
                >
                  Close
                </button>
              </div>
            </div>
            <div className="flex-1 bg-slate-100 min-h-[65vh]">
              <iframe
                src="/assets/quality/ISO-9001-2015-Certificate.pdf"
                title="ISO 9001:2015 Certificate Preview"
                className="w-full h-[70vh] border-0"
              />
            </div>
          </div>
        </div>
      )}
    </main>
  );
};

export default QualityCertificationsPage;
