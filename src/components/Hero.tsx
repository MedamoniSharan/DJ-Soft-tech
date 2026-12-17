import { motion } from 'framer-motion';
import { ArrowUpRight, ShieldCheck } from 'lucide-react';
import { COMPLIANCE_ITEMS } from '../data/companyData';
import {
  AnimatedCounter,
  BlurText,
  ParallaxFrame,
  SpotlightCard,
} from './MotionPrimitives';

const METRICS = [
  {
    id: 'value',
    label: 'Proposed Project Value',
    sub: '₹40,00,00,000',
    render: () => <AnimatedCounter to={40} prefix="₹" suffix=" Cr" />,
  },
  {
    id: 'timeline',
    label: 'Delivery Timeline',
    sub: '9 Execution Phases',
    render: () => <AnimatedCounter to={12} suffix=" Months" />,
  },
  {
    id: 'team',
    label: 'Senior Specialists',
    sub: 'Dedicated Team',
    render: () => (
      <>
        <AnimatedCounter to={40} />–<AnimatedCounter to={55} />
      </>
    ),
  },
  {
    id: 'market',
    label: 'Target Market',
    sub: 'Enterprise & Cloud',
    render: () => (
      <motion.span
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false, amount: 0.4 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        className="inline-block"
      >
        USA
      </motion.span>
    ),
  },
];

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-white pt-14 pb-20 lg:pt-20 lg:pb-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Bold Editorial Header with BlurText Reveal */}
        <div className="grid items-end gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="inline-flex items-center gap-2.5 rounded-full border border-slate-200 bg-slate-50 px-4 py-1.5 text-sm font-medium text-slate-700"
            >
              <span className="h-2 w-2 rounded-full bg-[#0F3D91]" />
              <span>USA Enterprise Digital Transformation — 2026</span>
            </motion.div>

            <h1 className="mt-6 text-4xl font-bold tracking-[-0.03em] text-slate-950 sm:text-6xl lg:text-[4.25rem] lg:leading-[1.04]">
              <BlurText text="We engineer" />{' '}
              <span className="text-[#0F3D91]">
                <BlurText text="AI-powered" delay={0.12} />
              </span>{' '}
              <BlurText text="enterprise platforms." delay={0.22} />
            </h1>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
          >
            <p className="text-base leading-relaxed text-slate-600 sm:text-lg">
              DJ Soft Tech Private Limited builds unified ERP, applied AI, CRM, and cloud-native
              systems engineered for US regulatory standards.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-3.5">
              <a
                href="#platform"
                className="group inline-flex items-center gap-2.5 rounded-full bg-slate-950 py-3 pr-3 pl-6 text-base font-semibold text-white transition-all hover:bg-[#0F3D91]"
              >
                <span>Explore Solutions</span>
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-slate-950 transition-transform group-hover:rotate-45">
                  <ArrowUpRight className="h-4 w-4" />
                </span>
              </a>
              <a
                href="#financials"
                className="inline-flex items-center rounded-full border border-slate-200 bg-white px-6 py-3.5 text-base font-semibold text-slate-800 transition-colors hover:border-slate-300 hover:bg-slate-50"
              >
                ₹40 Cr Plan
              </a>
            </div>
          </motion.div>
        </div>

        {/* Parallax Product Showcase Frame */}
        <ParallaxFrame className="mt-14" yOffset={28}>
          <div className="overflow-hidden rounded-3xl border border-slate-200/90 bg-[#070D1D] p-3 shadow-2xl shadow-slate-950/15 sm:p-5">
            <div className="overflow-hidden rounded-2xl border border-white/10 bg-white">
              <img
                src="/images/hero-platform.jpg"
                alt="DJ Soft Tech Enterprise AI and ERP Management Platform Interface"
                className="w-full object-cover"
              />
            </div>
          </div>
        </ParallaxFrame>

        {/* Credibility & Metrics Strip with Scroll-Triggered Animated Numbers */}
        <div className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-4">
          {METRICS.map((item) => (
            <SpotlightCard
              key={item.id}
              spotlightColor="rgba(15, 61, 145, 0.1)"
              className="rounded-2xl border border-slate-200/90 bg-white p-6 transition-colors hover:border-slate-300"
            >
              <div className="font-mono text-3xl font-bold tracking-tight text-slate-950 tabular-nums sm:text-4xl">
                {item.render()}
              </div>
              <div className="mt-2 text-sm font-semibold text-slate-800 sm:text-base">
                {item.label}
              </div>
              <div className="mt-0.5 text-xs font-medium text-slate-500 sm:text-sm">
                {item.sub}
              </div>
            </SpotlightCard>
          ))}
        </div>

        {/* Compliance Strip */}
        <div className="mt-6 flex flex-col gap-4 rounded-2xl border border-blue-100 bg-blue-50/50 px-6 py-5 md:flex-row md:items-center md:justify-between">
          <div className="flex items-center gap-2.5 text-sm font-semibold tracking-wider text-blue-900 uppercase">
            <ShieldCheck className="h-5 w-5 text-blue-700" />
            <span>US Market Compliance Readiness</span>
          </div>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            {COMPLIANCE_ITEMS.map((item) => (
              <div key={item.code} className="flex items-center gap-2">
                <span className="font-mono text-sm font-bold text-slate-950">{item.code}</span>
                <span className="hidden text-sm text-slate-600 sm:inline">— {item.title}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
