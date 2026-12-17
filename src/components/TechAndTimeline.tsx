import { useRef, useState } from 'react';
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import {
  Compass,
  PenTool,
  Database,
  Cpu,
  Cloud,
  Smartphone,
  ShieldCheck,
  Rocket,
  CheckCircle2,
} from 'lucide-react';
import { TECH_STACK, TIMELINE_PHASES } from '../data/companyData';
import { TechLogo } from './TechLogo';
import { Marquee, SpotlightCard } from './MotionPrimitives';

const ALL_TECHS = TECH_STACK.flatMap((group) => group.technologies);

const PHASE_ICONS = [
  Compass,
  PenTool,
  Database,
  Cpu,
  Cloud,
  Smartphone,
  ShieldCheck,
  Rocket,
  CheckCircle2,
];

const PHASE_IMAGES = [
  {
    src: '/images/phase-planning.jpg',
    caption: 'Discovery, Feasibility & Stakeholder Alignment',
  },
  {
    src: '/images/phase-ux.jpg',
    caption: 'System Blueprint & UI/UX Architecture',
  },
  {
    src: '/images/hero-platform.jpg',
    caption: 'Core ERP & Financial Engine Development',
  },
  {
    src: '/images/phase-ai.jpg',
    caption: 'Applied AI & CRM Automation Pipeline',
  },
  {
    src: '/images/phase-cloud.jpg',
    caption: 'AWS / Azure Cloud & Third-Party API Mesh',
  },
  {
    src: '/images/phase-mobile.jpg',
    caption: 'iOS & Android Executive & Employee Mobile Suite',
  },
  {
    src: '/images/phase-security.jpg',
    caption: 'SOC 2 Readiness, RBAC & Automated Playwright/Jest QA',
  },
  {
    src: '/images/team-workspace.jpg',
    caption: 'US Customer Pilot & Engineering Rollout',
  },
  {
    src: '/images/office-hq.jpg',
    caption: 'Production Launch, Training & 12-Month Support Handover',
  },
];

export function TechAndTimeline() {
  const [activePhaseIdx, setActivePhaseIdx] = useState(0);
  const pathContainerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: pathContainerRef,
    offset: ['start 75%', 'end 65%'],
  });
  const pathHeight = useTransform(scrollYProgress, [0, 1], ['0%', '100%']);

  const activePhase = TIMELINE_PHASES[activePhaseIdx] ?? TIMELINE_PHASES[0];
  const activeVisual = PHASE_IMAGES[activePhaseIdx] ?? PHASE_IMAGES[0];

  return (
    <>
      {/* Technology Stack */}
      <section
        id="architecture"
        className="relative border-b border-white/10 bg-[#050914] py-20 lg:py-28"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <span className="font-mono text-sm font-semibold tracking-wider text-orange-400 uppercase">
                02 / Technology Architecture
              </span>
              <h2 className="mt-2 text-4xl font-bold tracking-[-0.02em] text-white sm:text-5xl">
                Modern, production-grade stack.
              </h2>
              <p className="mt-4 text-lg text-slate-300">
                Engineered for high availability, strict US security standards, and seamless
                third-party API integration.
              </p>
            </div>
            <p className="text-sm font-medium text-slate-400">
              Final stack tailored to client architecture &amp; compliance requirements.
            </p>
          </div>

          {/* Smooth Infinite Tech Logo Marquee */}
          <div className="mt-10 rounded-2xl border border-white/10 bg-white/[0.03] py-5 backdrop-blur-md">
            <Marquee speedSeconds={34}>
              {ALL_TECHS.map((tech) => (
                <div
                  key={tech}
                  className="inline-flex shrink-0 items-center gap-3 rounded-full border border-white/15 bg-white/[0.06] px-5 py-2.5 text-sm font-semibold text-white"
                >
                  <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white p-1">
                    <TechLogo name={tech} className="h-5 w-5 shrink-0" />
                  </span>
                  <span>{tech}</span>
                </div>
              ))}
            </Marquee>
          </div>

          <div className="mt-8 grid gap-4 md:grid-cols-2">
            {TECH_STACK.map((item, idx) => (
              <motion.div
                key={item.area}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.45,
                  delay: idx * 0.06,
                  ease: [0.16, 1, 0.3, 1],
                }}
              >
                <SpotlightCard
                  spotlightColor="rgba(59, 130, 246, 0.16)"
                  className="flex flex-col justify-between gap-4 rounded-2xl border border-white/10 bg-white/[0.03] p-6 backdrop-blur-md transition-all hover:border-blue-400/40 sm:flex-row sm:items-center"
                >
                  <div className="flex items-center gap-3.5">
                    <span className="font-mono text-sm font-semibold text-slate-500">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <span className="font-mono text-sm font-bold tracking-wider text-blue-300 uppercase">
                      {item.area}
                    </span>
                  </div>

                  <div className="flex flex-wrap items-center gap-2.5 sm:justify-end">
                    {item.technologies.map((tech) => (
                      <div
                        key={tech}
                        className="inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-white/[0.06] px-3.5 py-2 text-sm font-semibold text-white transition-transform hover:scale-[1.03] hover:border-blue-400/50 sm:text-base"
                      >
                        <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white p-1">
                          <TechLogo name={tech} className="h-5 w-5 shrink-0" />
                        </span>
                        <span>{tech}</span>
                      </div>
                    ))}
                  </div>
                </SpotlightCard>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 12-Month Implementation Roadmap — Connected Path + Side-by-Side Images */}
      <section
        id="roadmap"
        className="relative border-b border-white/10 bg-[#070C1B] py-20 lg:py-28"
      >
        <div className="pointer-events-none absolute top-1/3 left-0 h-96 w-96 rounded-full bg-orange-500/10 blur-[130px]" />
        <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <span className="font-mono text-sm font-semibold tracking-wider text-orange-400 uppercase">
                03 / Delivery Schedule
              </span>
              <h2 className="mt-2 text-4xl font-bold tracking-[-0.02em] text-white sm:text-5xl">
                12-Month Implementation Path
              </h2>
              <p className="mt-4 text-lg text-slate-300">
                Nine connected execution steps from initial feasibility through US pilot
                deployment and full production handover.
              </p>
            </div>
            <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.05] px-5 py-2.5 font-mono text-sm font-medium text-slate-200">
              <span>Total Duration:</span>
              <span className="font-bold text-orange-400">12 Months</span>
            </div>
          </div>

          <div className="mt-14 grid items-start gap-10 lg:grid-cols-12">
            {/* Left 6 Cols: Connected Vertical Step Path */}
            <div ref={pathContainerRef} className="relative pl-10 sm:pl-12 lg:col-span-6">
              {/* Background Track Line */}
              <div className="absolute top-6 bottom-6 left-4 w-0.5 bg-white/15 sm:left-5" />
              {/* Scroll-Animated Active Blue-to-Orange Path */}
              <motion.div
                style={{ height: pathHeight }}
                className="absolute top-6 left-4 w-0.5 origin-top bg-gradient-to-b from-blue-500 via-sky-400 to-orange-500 sm:left-5"
              />

              <div className="space-y-4">
                {TIMELINE_PHASES.map((phase, idx) => {
                  const Icon = PHASE_ICONS[idx] ?? Compass;
                  const isActive = idx === activePhaseIdx;
                  return (
                    <motion.div
                      key={phase.phase}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true, amount: 0.2 }}
                      transition={{
                        duration: 0.45,
                        delay: idx * 0.07,
                        ease: [0.16, 1, 0.3, 1],
                      }}
                      className="relative"
                    >
                      {/* Step Node on the Path */}
                      <button
                        type="button"
                        onClick={() => setActivePhaseIdx(idx)}
                        aria-label={`Select ${phase.phase}`}
                        className={`absolute top-6 -left-10 flex h-8 w-8 items-center justify-center rounded-full border-2 font-mono text-xs font-bold transition-all sm:-left-12 sm:h-10 sm:w-10 sm:text-sm ${
                          isActive
                            ? 'scale-110 border-orange-400 bg-orange-500 text-white shadow-lg shadow-orange-500/40'
                            : 'border-white/25 bg-[#0B132B] text-slate-300 hover:border-blue-400'
                        }`}
                      >
                        {idx + 1}
                      </button>

                      {/* Step Card */}
                      <button
                        type="button"
                        onClick={() => setActivePhaseIdx(idx)}
                        onMouseEnter={() => setActivePhaseIdx(idx)}
                        className="w-full text-left"
                      >
                        <SpotlightCard
                          spotlightColor="rgba(59, 130, 246, 0.16)"
                          className={`rounded-2xl border p-5 backdrop-blur-md transition-all ${
                            isActive
                              ? 'border-blue-500/60 bg-gradient-to-r from-blue-600/20 to-indigo-600/10 shadow-lg shadow-blue-950/40'
                              : 'border-white/10 bg-white/[0.03] hover:border-white/25 hover:bg-white/[0.06]'
                          }`}
                        >
                          <div className="flex items-center justify-between gap-3">
                            <div className="flex items-center gap-3">
                              <div
                                className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border ${
                                  isActive
                                    ? 'border-blue-400/50 bg-blue-500/20 text-blue-300'
                                    : 'border-white/10 bg-white/5 text-slate-400'
                                }`}
                              >
                                <Icon className="h-5 w-5" />
                              </div>
                              <div>
                                <div className="flex items-center gap-2">
                                  <span className="font-mono text-xs font-bold text-blue-300 uppercase">
                                    {phase.phase}
                                  </span>
                                  <span className="text-slate-600">•</span>
                                  <span className="font-mono text-xs font-semibold text-orange-400">
                                    {phase.duration}
                                  </span>
                                </div>
                                <h3 className="mt-0.5 text-lg font-bold tracking-tight text-white">
                                  {phase.title}
                                </h3>
                              </div>
                            </div>

                            <span
                              className={`shrink-0 rounded-full px-3 py-1 font-mono text-xs font-semibold ${
                                isActive
                                  ? 'bg-blue-600 text-white'
                                  : 'border border-white/15 bg-white/5 text-slate-300'
                              }`}
                            >
                              {phase.months}
                            </span>
                          </div>
                        </SpotlightCard>
                      </button>
                    </motion.div>
                  );
                })}
              </div>
            </div>

            {/* Right 6 Cols: Sticky Side-by-Side Images Showcase */}
            <div className="lg:sticky lg:top-28 lg:col-span-6">
              <div className="rounded-3xl border border-white/15 bg-white/[0.04] p-4 shadow-2xl shadow-black/40 backdrop-blur-xl sm:p-6">
                <div className="flex items-center justify-between border-b border-white/10 pb-4">
                  <div>
                    <span className="font-mono text-xs font-bold text-orange-400 uppercase">
                      {activePhase.phase} — {activePhase.months}
                    </span>
                    <h3 className="mt-1 text-xl font-bold text-white">
                      {activePhase.title}
                    </h3>
                  </div>
                  <span className="rounded-full border border-white/15 bg-white/10 px-3.5 py-1.5 font-mono text-xs font-bold text-blue-300">
                    {activePhase.duration}
                  </span>
                </div>

                {/* Primary Active Stage Image */}
                <div className="mt-4 overflow-hidden rounded-2xl border border-white/15 bg-[#050914]">
                  <AnimatePresence mode="wait">
                    <motion.img
                      key={activeVisual.src + activePhaseIdx}
                      src={activeVisual.src}
                      alt={activeVisual.caption}
                      initial={{ opacity: 0, scale: 1.02 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.25 }}
                      className="aspect-[16/10] w-full object-cover"
                    />
                  </AnimatePresence>
                  <div className="border-t border-white/10 bg-white/[0.03] px-4 py-3 text-sm font-medium text-slate-200">
                    {activeVisual.caption}
                  </div>
                </div>

                {/* Side-by-Side Images Strip */}
                <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
                  <button
                    type="button"
                    onClick={() => setActivePhaseIdx(2)}
                    className={`overflow-hidden rounded-xl border-2 text-left transition-all ${
                      activePhaseIdx >= 1 && activePhaseIdx <= 4
                        ? 'border-blue-500 ring-2 ring-blue-500/30'
                        : 'border-white/10 opacity-75 hover:opacity-100'
                    }`}
                  >
                    <img
                      src="/images/hero-platform.jpg"
                      alt="Enterprise AI & ERP Platform"
                      className="aspect-[4/3] w-full object-cover"
                    />
                    <div className="bg-white/[0.05] px-2.5 py-1.5 text-xs font-semibold text-slate-200">
                      ERP &amp; AI Core
                    </div>
                  </button>

                  <button
                    type="button"
                    onClick={() => setActivePhaseIdx(5)}
                    className={`overflow-hidden rounded-xl border-2 text-left transition-all ${
                      activePhaseIdx === 5
                        ? 'border-blue-500 ring-2 ring-blue-500/30'
                        : 'border-white/10 opacity-75 hover:opacity-100'
                    }`}
                  >
                    <img
                      src="/images/phase-mobile.jpg"
                      alt="iOS and Android Enterprise Mobile Suite"
                      className="aspect-[4/3] w-full object-cover"
                    />
                    <div className="bg-white/[0.05] px-2.5 py-1.5 text-xs font-semibold text-slate-200">
                      Mobile Apps
                    </div>
                  </button>

                  <button
                    type="button"
                    onClick={() => setActivePhaseIdx(6)}
                    className={`overflow-hidden rounded-xl border-2 text-left transition-all ${
                      activePhaseIdx === 6
                        ? 'border-blue-500 ring-2 ring-blue-500/30'
                        : 'border-white/10 opacity-75 hover:opacity-100'
                    }`}
                  >
                    <img
                      src="/images/phase-security.jpg"
                      alt="Cybersecurity & Automated QA Testing"
                      className="aspect-[4/3] w-full object-cover"
                    />
                    <div className="bg-white/[0.05] px-2.5 py-1.5 text-xs font-semibold text-slate-200">
                      Security &amp; QA
                    </div>
                  </button>

                  <button
                    type="button"
                    onClick={() => setActivePhaseIdx(7)}
                    className={`overflow-hidden rounded-xl border-2 text-left transition-all ${
                      activePhaseIdx === 0 || activePhaseIdx >= 7
                        ? 'border-blue-500 ring-2 ring-blue-500/30'
                        : 'border-white/10 opacity-75 hover:opacity-100'
                    }`}
                  >
                    <img
                      src="/images/team-workspace.jpg"
                      alt="US Pilot & Launch Team"
                      className="aspect-[4/3] w-full object-cover"
                    />
                    <div className="bg-white/[0.05] px-2.5 py-1.5 text-xs font-semibold text-slate-200">
                      US Launch
                    </div>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
