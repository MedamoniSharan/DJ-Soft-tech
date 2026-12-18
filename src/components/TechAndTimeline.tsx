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
        className="relative border-b border-[#E2E8F0] bg-[#F8FAFC] py-20 lg:py-28"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <span className="font-mono text-sm font-semibold tracking-wider text-[#0369A1] uppercase">
                02 / Technology Architecture
              </span>
              <h2 className="mt-2 text-4xl font-bold tracking-[-0.02em] text-[#020617] sm:text-5xl">
                Modern, production-grade stack.
              </h2>
              <p className="mt-4 text-lg text-[#475569]">
                Engineered for high availability, strict US security standards, and seamless
                third-party API integration.
              </p>
            </div>
            <p className="text-sm font-medium text-[#475569]">
              Final stack tailored to client architecture &amp; compliance requirements.
            </p>
          </div>

          {/* Smooth Infinite Tech Logo Marquee with Pause Control */}
          <div className="mt-10 rounded-2xl border border-[#E2E8F0] bg-white py-5 shadow-2xs">
            <Marquee speedSeconds={34}>
              {ALL_TECHS.map((tech) => (
                <div
                  key={tech}
                  className="inline-flex shrink-0 items-center gap-3 rounded-full border border-[#E2E8F0] bg-[#F8FAFC] px-5 py-2.5 text-sm font-semibold text-[#0F172A]"
                >
                  <TechLogo name={tech} className="h-6 w-6 shrink-0" />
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
                  spotlightColor="rgba(3, 105, 161, 0.08)"
                  className="flex flex-col justify-between gap-4 rounded-2xl border border-[#E2E8F0] bg-white p-6 transition-all hover:border-[#0369A1]/50 sm:flex-row sm:items-center"
                >
                  <div className="flex items-center gap-3.5">
                    <span className="font-mono text-sm font-semibold text-[#94A3B8]">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <span className="font-mono text-sm font-bold tracking-wider text-[#0369A1] uppercase">
                      {item.area}
                    </span>
                  </div>

                  <div className="flex flex-wrap items-center gap-2.5 sm:justify-end">
                    {item.technologies.map((tech) => (
                      <div
                        key={tech}
                        className="inline-flex items-center gap-2.5 rounded-full border border-[#E2E8F0] bg-[#F8FAFC] px-3.5 py-2 text-sm font-semibold text-[#0F172A] transition-transform hover:scale-[1.03] hover:border-[#0369A1]/40 hover:bg-white sm:text-base"
                      >
                        <TechLogo name={tech} className="h-6 w-6 shrink-0" />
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
        className="relative border-b border-[#E2E8F0] bg-white py-20 lg:py-28"
      >
        <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <span className="font-mono text-sm font-semibold tracking-wider text-[#0369A1] uppercase">
                03 / Delivery Schedule
              </span>
              <h2 className="mt-2 text-4xl font-bold tracking-[-0.02em] text-[#020617] sm:text-5xl">
                12-Month Implementation Path
              </h2>
              <p className="mt-4 text-lg text-[#475569]">
                Nine connected execution steps from initial feasibility through US pilot
                deployment and full production handover.
              </p>
            </div>
            <div className="inline-flex items-center gap-2 rounded-full border border-[#E2E8F0] bg-[#F8FAFC] px-5 py-2.5 font-mono text-sm font-medium text-[#334155]">
              <span>Total Duration:</span>
              <span className="font-bold text-[#0369A1]">12 Months</span>
            </div>
          </div>

          <div className="mt-14 grid items-start gap-10 lg:grid-cols-12">
            {/* Left 6 Cols: Connected Vertical Step Path */}
            <div ref={pathContainerRef} className="relative pl-10 sm:pl-12 lg:col-span-6">
              <div className="absolute top-6 bottom-6 left-4 w-0.5 bg-[#E2E8F0] sm:left-5" />
              <motion.div
                style={{ height: pathHeight }}
                className="absolute top-6 left-4 w-0.5 origin-top bg-gradient-to-b from-[#0F172A] via-[#0369A1] to-[#0EA5E9] sm:left-5"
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
                      <button
                        type="button"
                        onClick={() => setActivePhaseIdx(idx)}
                        aria-label={`Select ${phase.phase}`}
                        className={`absolute top-6 -left-10 flex h-8 w-8 items-center justify-center rounded-full border-2 font-mono text-xs font-bold transition-all sm:-left-12 sm:h-10 sm:w-10 sm:text-sm ${
                          isActive
                            ? 'scale-110 border-[#0369A1] bg-[#0369A1] text-white shadow-md shadow-sky-900/20'
                            : 'border-[#CBD5E1] bg-white text-[#334155] hover:border-[#0369A1]'
                        }`}
                      >
                        {idx + 1}
                      </button>

                      <button
                        type="button"
                        onClick={() => setActivePhaseIdx(idx)}
                        onMouseEnter={() => setActivePhaseIdx(idx)}
                        className="w-full text-left"
                      >
                        <SpotlightCard
                          spotlightColor="rgba(3, 105, 161, 0.08)"
                          className={`rounded-2xl border p-5 transition-all ${
                            isActive
                              ? 'border-[#0369A1] bg-[#F8FAFC] shadow-sm'
                              : 'border-[#E2E8F0] bg-white hover:border-[#0369A1]/40 hover:bg-[#F8FAFC]'
                          }`}
                        >
                          <div className="flex items-center justify-between gap-3">
                            <div className="flex items-center gap-3">
                              <div
                                className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border ${
                                  isActive
                                    ? 'border-[#0369A1]/30 bg-[#0369A1] text-white'
                                    : 'border-[#E2E8F0] bg-[#F8FAFC] text-[#0F172A]'
                                }`}
                              >
                                <Icon className="h-5 w-5" />
                              </div>
                              <div>
                                <div className="flex items-center gap-2">
                                  <span className="font-mono text-xs font-bold text-[#0369A1] uppercase">
                                    {phase.phase}
                                  </span>
                                  <span className="text-slate-300">•</span>
                                  <span className="font-mono text-xs font-semibold text-[#475569]">
                                    {phase.duration}
                                  </span>
                                </div>
                                <h3 className="mt-0.5 text-lg font-bold tracking-tight text-[#020617]">
                                  {phase.title}
                                </h3>
                              </div>
                            </div>

                            <span
                              className={`shrink-0 rounded-full px-3 py-1 font-mono text-xs font-semibold ${
                                isActive
                                  ? 'bg-[#0F172A] text-white'
                                  : 'border border-[#E2E8F0] bg-[#F8FAFC] text-[#334155]'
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
              <div className="rounded-3xl border border-[#E2E8F0] bg-[#F8FAFC] p-4 shadow-lg shadow-slate-900/5 sm:p-6">
                <div className="flex items-center justify-between border-b border-[#E2E8F0] pb-4">
                  <div>
                    <span className="font-mono text-xs font-bold text-[#0369A1] uppercase">
                      {activePhase.phase} — {activePhase.months}
                    </span>
                    <h3 className="mt-1 text-xl font-bold text-[#020617]">
                      {activePhase.title}
                    </h3>
                  </div>
                  <span className="rounded-full border border-[#E2E8F0] bg-white px-3.5 py-1.5 font-mono text-xs font-bold text-[#0F172A]">
                    {activePhase.duration}
                  </span>
                </div>

                <div className="mt-4 overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white">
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
                  <div className="border-t border-[#E2E8F0] bg-white px-4 py-3 text-sm font-medium text-[#334155]">
                    {activeVisual.caption}
                  </div>
                </div>

                <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
                  <button
                    type="button"
                    onClick={() => setActivePhaseIdx(2)}
                    className={`overflow-hidden rounded-xl border-2 text-left transition-all ${
                      activePhaseIdx >= 1 && activePhaseIdx <= 4
                        ? 'border-[#0369A1] ring-2 ring-[#0369A1]/20'
                        : 'border-[#E2E8F0] opacity-80 hover:opacity-100'
                    }`}
                  >
                    <img
                      src="/images/hero-platform.jpg"
                      alt="Enterprise AI & ERP Platform"
                      className="aspect-[4/3] w-full object-cover"
                    />
                    <div className="bg-white px-2.5 py-1.5 text-xs font-semibold text-[#0F172A]">
                      ERP &amp; AI Core
                    </div>
                  </button>

                  <button
                    type="button"
                    onClick={() => setActivePhaseIdx(5)}
                    className={`overflow-hidden rounded-xl border-2 text-left transition-all ${
                      activePhaseIdx === 5
                        ? 'border-[#0369A1] ring-2 ring-[#0369A1]/20'
                        : 'border-[#E2E8F0] opacity-80 hover:opacity-100'
                    }`}
                  >
                    <img
                      src="/images/phase-mobile.jpg"
                      alt="iOS and Android Enterprise Mobile Suite"
                      className="aspect-[4/3] w-full object-cover"
                    />
                    <div className="bg-white px-2.5 py-1.5 text-xs font-semibold text-[#0F172A]">
                      Mobile Apps
                    </div>
                  </button>

                  <button
                    type="button"
                    onClick={() => setActivePhaseIdx(6)}
                    className={`overflow-hidden rounded-xl border-2 text-left transition-all ${
                      activePhaseIdx === 6
                        ? 'border-[#0369A1] ring-2 ring-[#0369A1]/20'
                        : 'border-[#E2E8F0] opacity-80 hover:opacity-100'
                    }`}
                  >
                    <img
                      src="/images/phase-security.jpg"
                      alt="Cybersecurity & Automated QA Testing"
                      className="aspect-[4/3] w-full object-cover"
                    />
                    <div className="bg-white px-2.5 py-1.5 text-xs font-semibold text-[#0F172A]">
                      Security &amp; QA
                    </div>
                  </button>

                  <button
                    type="button"
                    onClick={() => setActivePhaseIdx(7)}
                    className={`overflow-hidden rounded-xl border-2 text-left transition-all ${
                      activePhaseIdx === 0 || activePhaseIdx >= 7
                        ? 'border-[#0369A1] ring-2 ring-[#0369A1]/20'
                        : 'border-[#E2E8F0] opacity-80 hover:opacity-100'
                    }`}
                  >
                    <img
                      src="/images/team-workspace.jpg"
                      alt="US Pilot & Launch Team"
                      className="aspect-[4/3] w-full object-cover"
                    />
                    <div className="bg-white px-2.5 py-1.5 text-xs font-semibold text-[#0F172A]">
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
