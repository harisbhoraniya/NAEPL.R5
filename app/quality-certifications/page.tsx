'use client';
import React from 'react';
import Link from 'next/link';
import { Breadcrumb } from '@/components/Breadcrumb';
import {
  ShieldCheck,
  CheckCircle2,
  Award,
  FileCheck,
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
      title: 'Digital Vernier Caliper (0–150mm)',
      image: '/assets/quality/digital_vernier_caliper_yuzuki.jpg',
      desc: 'Used for measuring external, internal and depth dimensions of components.',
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
      {/* ── 1. Hero Banner ── */}
      <section className="relative w-full min-h-[380px] sm:min-h-[420px] md:min-h-[480px] flex items-start bg-[#0a110e] overflow-hidden">
        {/* Dark Cinematic Gradient Overlay */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse at 80% 20%, rgba(0,68,40,0.45) 0%, rgba(10,17,14,0.92) 70%, #0a110e 100%)',
          }}
        />

        {/* Decorative Grid Pattern */}
        <div
          className="absolute inset-0 opacity-15 pointer-events-none"
          style={{
            backgroundImage:
              'radial-gradient(circle at 1px 1px, rgba(255,255,255,0.4) 1px, transparent 0)',
            backgroundSize: '28px 28px',
          }}
        />

        {/* Hero Content */}
        <div className="relative z-10 max-w-[1240px] mx-auto px-4 sm:px-8 md:px-12 pt-6 sm:pt-8 md:pt-9 pb-12 sm:pb-16 w-full">
          <Breadcrumb variant="dark" items={[{ label: 'Home', href: '/' }, { label: 'Quality & Certifications' }]} />
          <p className="text-[12px] sm:text-[13px] font-semibold text-[#8fd6ae] tracking-[0.16em] uppercase mb-4 drop-shadow-sm flex items-center gap-2.5">
            <span className="inline-block w-5 h-[1.5px] bg-[#8fd6ae]" />
            N GANDHI ADVANCE ENGINEERING · QUALITY MANAGEMENT SYSTEM
          </p>

          <h1 className="text-3xl sm:text-5xl md:text-[54px] lg:text-[58px] font-bold text-white tracking-tight leading-[1.1] mb-5 sm:mb-6 drop-shadow-[0_2px_24px_rgba(0,0,0,0.35)]">
            Certified Engineering Rigor. <br className="hidden sm:inline" />
            <span className="text-[#8fd6ae]">Zero-Defect Commitment.</span>
          </h1>

          <p className="text-sm sm:text-base md:text-[16.5px] text-white/90 font-light leading-relaxed max-w-[660px] mb-8 drop-shadow-[0_1px_12px_rgba(0,0,0,0.3)]">
            Manufactured under certified ISO 9001:2015 quality management systems, D-U-N-S® registered credibility, and rigorous in-house metallurgical and dimensional inspection labs.
          </p>

          <div className="flex flex-wrap items-center gap-3 sm:gap-4">
            <a
              href="#certifications"
              className="inline-flex items-center gap-2 bg-[#004428] hover:bg-[#00331e] text-white px-6 py-3.5 rounded-xl text-[13px] sm:text-[14px] font-bold tracking-wide uppercase transition-all shadow-lg hover:shadow-emerald-950/40"
            >
              <span>Explore Certifications</span>
              <ArrowRight size={15} />
            </a>
            <Link
              href="/contact?subject=Quality%20Documentation%20and%20Certificates"
              className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 text-white border border-white/20 px-6 py-3.5 rounded-xl text-[13px] sm:text-[14px] font-medium tracking-wide transition-all backdrop-blur-sm"
            >
              <Download size={15} />
              <span>Request Certificates &amp; MTC</span>
            </Link>
          </div>
        </div>

        {/* Bottom Accent Line */}
        <div className="absolute bottom-0 left-0 right-0 h-[3px] bg-gradient-to-r from-[#004428] via-[#0d8a68] to-[#8c2442] z-20 pointer-events-none" />
      </section>

      {/* ── 2. Quality Policy Statement ── */}
      <section className="py-12 sm:py-16 bg-white border-b border-slate-200">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          <div className="bg-gradient-to-br from-slate-50 to-emerald-50/30 border border-slate-200 rounded-2xl p-6 sm:p-10 md:p-12 relative overflow-hidden">
            <div className="absolute -right-10 -bottom-10 opacity-5 pointer-events-none">
              <ShieldCheck size={280} className="text-[#004428]" />
            </div>

            <div className="max-w-[850px] relative z-10">
              <span className="text-[11px] font-bold tracking-[0.16em] uppercase text-[#004428] block mb-2">
                CORPORATE QUALITY POLICY · N GANDHI GROUP
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight mb-4">
                Precision Without Compromise across Every Component We Deliver
              </h2>
              <blockquote className="text-[15px] sm:text-[16px] text-slate-700 leading-relaxed italic border-l-4 border-[#004428] pl-5 my-5">
                At N Gandhi Advance Engineering Private Limited (NAEPL), quality is considered throughout the manufacturing process—from material receipt and production to inspection and final dispatch. Our quality approach focuses on dimensional accuracy, consistent workmanship, reliable measurement practices and appropriate documentation.
              </blockquote>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-8 pt-6 border-t border-slate-200/80">
                <div>
                  <p className="text-[22px] sm:text-[26px] font-bold text-[#004428]">100%</p>
                  <p className="text-[11.5px] font-semibold text-slate-600 uppercase tracking-wide">PDI Verification</p>
                </div>
                <div>
                  <p className="text-[22px] sm:text-[26px] font-bold text-[#004428]">ISO</p>
                  <p className="text-[11.5px] font-semibold text-slate-600 uppercase tracking-wide">9001:2015 QMS</p>
                </div>
                <div>
                  <p className="text-[22px] sm:text-[26px] font-bold text-[#004428]">EN 10204</p>
                  <p className="text-[11.5px] font-semibold text-slate-600 uppercase tracking-wide">3.1 MTC Traceable</p>
                </div>
                <div>
                  <p className="text-[22px] sm:text-[26px] font-bold text-[#004428]">D-U-N-S®</p>
                  <p className="text-[11.5px] font-semibold text-slate-600 uppercase tracking-wide">Registered Firm</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── 3. Certifications & Credentials Showcase ── */}
      <section className="py-14 sm:py-20 bg-[#f8fafc]" id="certifications">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          <div className="text-center max-w-[720px] mx-auto mb-12 sm:mb-16">
            <span className="text-[11px] font-bold tracking-[0.16em] uppercase text-[#004428] block mb-2">
              ACCREDITED QUALITY STANDARDS
            </span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-slate-900 tracking-tight">
              Recognized Credentials for Global Compliance
            </h2>
            <p className="text-[14px] sm:text-[15px] text-slate-600 mt-3 leading-relaxed">
              Our facilities, documentation, and manufacturing protocols are independently validated to satisfy rigorous engineering standards worldwide.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
            {certifications.map((cert) => (
              <div
                key={cert.id}
                className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 flex flex-col shadow-sm hover:shadow-md hover:border-[#004428]/40 transition-all duration-300"
              >
                <div className="flex items-start justify-between gap-4 mb-4">
                  <div className="p-3 bg-emerald-50 rounded-xl text-[#004428] border border-emerald-100">
                    <Award size={28} />
                  </div>
                  <span className="px-3 py-1 bg-emerald-100 text-emerald-800 text-[11px] font-bold uppercase tracking-wider rounded-full">
                    {cert.badge}
                  </span>
                </div>

                <h3 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight mb-1">
                  {cert.title}
                </h3>
                <p className="text-[12px] font-semibold text-[#8c2442] uppercase tracking-wider mb-4">
                  {cert.authority}
                </p>

                <p className="text-[13.5px] sm:text-[14px] text-slate-600 leading-relaxed mb-6 flex-1">
                  {cert.scope}
                </p>

                <div className="pt-5 border-t border-slate-100">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-3">
                    Compliance Highlights
                  </p>
                  <ul className="space-y-2">
                    {cert.highlights.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2.5 text-[13px] text-slate-700">
                        <CheckCircle2 size={15} className="text-[#004428] shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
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

          {/* NABL-Accredited Testing Support */}
          <div className="mt-10 bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center gap-4">
            <div className="w-11 h-11 rounded-xl bg-emerald-50 border border-emerald-200 text-[#004428] flex items-center justify-center shrink-0">
              <FileCheck size={22} />
            </div>
            <div>
              <h3 className="text-[15px] font-bold text-slate-900 mb-1">
                NABL-Accredited Testing Support
              </h3>
              <p className="text-[13.5px] text-slate-600 leading-relaxed">
                NABL-accredited testing can be arranged through recognised external laboratories wherever required by customer or project specifications.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── 6. Manufacturing Excellence & Continuous Improvement ── */}
      <section className="py-14 sm:py-20 bg-white border-y border-slate-200">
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
                className="bg-[#f8fafc] border border-slate-200/90 rounded-xl p-5 flex items-start gap-3.5 hover:border-emerald-500/40 hover:bg-emerald-50/20 hover:shadow-sm transition-all duration-200"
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

      {/* ── 5. Trust Row ── */}
      <TrustRow />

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
    </main>
  );
};

export default QualityCertificationsPage;
