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
    <section className="relative overflow-hidden border-b border-[#E2E8F0] bg-[#F8FAFC] pt-14 pb-20 lg:pt-20 lg:pb-28">
      <div className="bg-subtle-grid pointer-events-none absolute inset-0 opacity-50 [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_80%)]" />
      <div className="pointer-events-none absolute -top-24 left-1/4 h-[26rem] w-[34rem] rounded-full bg-sky-200/40 blur-[120px]" />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        {/* Editorial Header */}
        <div className="grid items-end gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="inline-flex items-center gap-2.5 rounded-full border border-[#E2E8F0] bg-white px-4 py-1.5 text-sm font-semibold text-[#0F172A] shadow-2xs"
            >
              <span className="h-2 w-2 rounded-full bg-[#0369A1]" />
              <span>USA Enterprise Digital Transformation — 2026</span>
            </motion.div>

            <h1 className="mt-6 text-4xl font-bold tracking-[-0.03em] text-[#020617] sm:text-6xl lg:text-[4.25rem] lg:leading-[1.04]">
              <BlurText text="We engineer" />{' '}
              <span className="text-[#0369A1]">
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
            <p className="text-base leading-relaxed text-[#475569] sm:text-lg">
              DJ Soft Tech Private Limited builds unified ERP, applied AI, CRM, and cloud-native
              systems engineered for US regulatory standards.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-3.5">
              <a
                href="#platform"
                className="group inline-flex min-h-[48px] items-center gap-2.5 rounded-full bg-[#0F172A] py-3 pr-3 pl-6 text-base font-semibold text-white shadow-sm transition-all hover:bg-[#0369A1]"
              >
                <span>Explore Solutions</span>
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-[#0F172A] transition-transform group-hover:rotate-45">
                  <ArrowUpRight className="h-4 w-4" />
                </span>
              </a>
              <a
                href="#financials"
                className="inline-flex min-h-[48px] items-center rounded-full border border-[#E2E8F0] bg-white px-6 py-3 text-base font-semibold text-[#0F172A] transition-colors hover:border-[#0369A1] hover:text-[#0369A1]"
              >
                ₹40 Cr Plan
              </a>
            </div>
          </motion.div>
        </div>

        {/* Clean Elevated Product Showcase Frame */}
        <ParallaxFrame className="mt-14" yOffset={26}>
          <div className="rounded-3xl border border-[#E2E8F0] bg-white p-3 shadow-xl shadow-slate-900/5 sm:p-5">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2 px-1">
              <div className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-slate-300" />
                <span className="h-2.5 w-2.5 rounded-full bg-slate-300" />
                <span className="h-2.5 w-2.5 rounded-full bg-slate-300" />
                <span className="ml-2 font-mono text-xs font-medium text-[#475569]">
                  djsofttech.enterprise / ai-command-center
                </span>
              </div>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 font-mono text-[11px] font-semibold text-emerald-700">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                99.99% Cloud SLA
              </span>
            </div>
            <div className="overflow-hidden rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC]">
              <img
                src="/images/hero-platform.jpg"
                alt="DJ Soft Tech Enterprise AI and ERP Management Platform Interface"
                className="w-full object-cover"
              />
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
                spotlightColor="rgba(3, 105, 161, 0.08)"
                className="h-full rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-2xs transition-colors hover:border-[#0369A1]/50"
              >
                <div className="font-mono text-3xl font-bold tracking-tight text-[#0369A1] tabular-nums sm:text-4xl">
                  {item.render()}
                </div>
                <div className="mt-2 text-sm font-semibold text-[#020617] sm:text-base">
                  {item.label}
                </div>
                <div className="mt-0.5 text-xs font-medium text-[#475569] sm:text-sm">
                  {item.sub}
                </div>
              </SpotlightCard>
            </motion.div>
          ))}
        </div>

        {/* Compliance Strip */}
        <div className="mt-6 flex flex-col gap-4 rounded-2xl border border-[#E2E8F0] bg-white px-6 py-5 md:flex-row md:items-center md:justify-between">
          <div className="flex items-center gap-2.5 text-sm font-semibold tracking-wider text-[#0F172A] uppercase">
            <ShieldCheck className="h-5 w-5 text-[#0369A1]" />
            <span>US Market Compliance Readiness</span>
          </div>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            {COMPLIANCE_ITEMS.map((item) => (
              <div key={item.code} className="flex items-center gap-2">
                <span className="font-mono text-sm font-bold text-[#020617]">{item.code}</span>
                <span className="hidden text-sm text-[#475569] sm:inline">— {item.title}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
