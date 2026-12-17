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
    <section className="relative overflow-hidden border-b border-white/10 bg-[#050914] pt-14 pb-20 lg:pt-20 lg:pb-28">
      {/* Linear / Raycast Ambient Mesh Glows & Sweeping Spotlight Beam */}
      <div className="bg-subtle-grid pointer-events-none absolute inset-0 opacity-30 [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_80%)]" />
      <motion.div
        animate={{ opacity: [0.45, 0.75, 0.45], scale: [1, 1.06, 1] }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute -top-24 left-1/4 h-[28rem] w-[36rem] rounded-full bg-blue-600/20 blur-[120px]"
      />
      <motion.div
        animate={{ opacity: [0.35, 0.6, 0.35], scale: [1, 1.08, 1] }}
        transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
        className="pointer-events-none absolute top-28 right-1/5 h-[22rem] w-[28rem] rounded-full bg-orange-500/15 blur-[120px]"
      />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        {/* Editorial Header with BlurText Reveal */}
        <div className="grid items-end gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-white/[0.05] px-4 py-1.5 text-sm font-medium text-blue-200 backdrop-blur-md"
            >
              <span className="h-2 w-2 rounded-full bg-orange-400 shadow-[0_0_10px_#fb923c]" />
              <span>USA Enterprise Digital Transformation — 2026</span>
            </motion.div>

            <h1 className="mt-6 text-4xl font-bold tracking-[-0.03em] text-white sm:text-6xl lg:text-[4.25rem] lg:leading-[1.04]">
              <BlurText text="We engineer" />{' '}
              <span className="bg-gradient-to-r from-blue-400 via-sky-300 to-orange-400 bg-clip-text text-transparent">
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
            <p className="text-base leading-relaxed text-slate-300 sm:text-lg">
              DJ Soft Tech Private Limited builds unified ERP, applied AI, CRM, and cloud-native
              systems engineered for US regulatory standards.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-3.5">
              <a
                href="#platform"
                className="group inline-flex items-center gap-2.5 rounded-full bg-gradient-to-r from-blue-600 to-indigo-600 py-3 pr-3 pl-6 text-base font-semibold text-white shadow-lg shadow-blue-600/30 transition-all hover:from-blue-500 hover:to-indigo-500"
              >
                <span>Explore Solutions</span>
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-blue-700 transition-transform group-hover:rotate-45">
                  <ArrowUpRight className="h-4 w-4" />
                </span>
              </a>
              <a
                href="#financials"
                className="inline-flex items-center rounded-full border border-white/15 bg-white/[0.05] px-6 py-3.5 text-base font-semibold text-white backdrop-blur-md transition-colors hover:border-orange-400/50 hover:bg-white/[0.1]"
              >
                ₹40 Cr Plan
              </a>
            </div>
          </motion.div>
        </div>

        {/* Glassmorphic Parallax Product Showcase Frame with Gradient Hairline Border */}
        <ParallaxFrame className="mt-14" yOffset={28}>
          <div className="rounded-3xl bg-gradient-to-b from-blue-400/35 via-white/15 to-orange-400/20 p-[1px] shadow-2xl shadow-blue-950/60">
            <div className="relative rounded-[23px] bg-[#091126]/90 p-3 backdrop-blur-2xl sm:p-5">
              <div className="mb-3 flex flex-wrap items-center justify-between gap-2 px-1">
                <div className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-rose-500/80" />
                  <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
                  <span className="ml-2 font-mono text-xs font-medium text-slate-400">
                    djsofttech.enterprise / ai-command-center
                  </span>
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/30 bg-emerald-500/10 px-3 py-1 font-mono text-[11px] font-semibold text-emerald-300">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                  99.99% Cloud SLA
                </span>
              </div>
              <div className="overflow-hidden rounded-2xl border border-white/15 bg-white">
                <img
                  src="/images/hero-platform.jpg"
                  alt="DJ Soft Tech Enterprise AI and ERP Management Platform Interface"
                  className="w-full object-cover"
                />
              </div>
            </div>
          </div>
        </ParallaxFrame>

        {/* Credibility & Metrics Strip with One-by-One Scroll Reveal */}
        <div className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-4">
          {METRICS.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.25 }}
              transition={{
                duration: 0.5,
                delay: idx * 0.1,
                ease: [0.16, 1, 0.3, 1],
              }}
            >
              <SpotlightCard
                spotlightColor={
                  idx % 2 === 0 ? 'rgba(59, 130, 246, 0.2)' : 'rgba(249, 115, 22, 0.16)'
                }
                className="h-full rounded-2xl border border-white/10 bg-white/[0.04] p-6 backdrop-blur-md transition-colors hover:border-white/25"
              >
                <div
                  className={`font-mono text-3xl font-bold tracking-tight tabular-nums sm:text-4xl ${
                    idx % 2 === 0 ? 'text-blue-400' : 'text-orange-400'
                  }`}
                >
                  {item.render()}
                </div>
                <div className="mt-2 text-sm font-semibold text-white sm:text-base">
                  {item.label}
                </div>
                <div className="mt-0.5 text-xs font-medium text-slate-400 sm:text-sm">
                  {item.sub}
                </div>
              </SpotlightCard>
            </motion.div>
          ))}
        </div>

        {/* Glassmorphic Compliance Strip */}
        <div className="mt-6 flex flex-col gap-4 rounded-2xl border border-white/10 bg-white/[0.03] px-6 py-5 backdrop-blur-md md:flex-row md:items-center md:justify-between">
          <div className="flex items-center gap-2.5 text-sm font-semibold tracking-wider text-blue-300 uppercase">
            <ShieldCheck className="h-5 w-5 text-orange-400" />
            <span>US Market Compliance Readiness</span>
          </div>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            {COMPLIANCE_ITEMS.map((item) => (
              <div key={item.code} className="flex items-center gap-2">
                <span className="font-mono text-sm font-bold text-white">{item.code}</span>
                <span className="hidden text-sm text-slate-400 sm:inline">— {item.title}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
