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
      <section id="architecture" className="border-b border-slate-200 bg-white py-20 lg:py-28">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <span className="font-mono text-sm font-semibold tracking-wider text-orange-600 uppercase">
                02 / Technology Architecture
              </span>
              <h2 className="mt-2 text-4xl font-bold tracking-[-0.02em] text-[#041B4E] sm:text-5xl">
                Modern, production-grade stack.
              </h2>
              <p className="mt-4 text-lg text-slate-600">
                Engineered for high availability, strict US security standards, and seamless
                third-party API integration.
              </p>
            </div>
            <p className="text-sm font-medium text-slate-500">
              Final stack tailored to client architecture &amp; compliance requirements.
            </p>
          </div>

          {/* Smooth Infinite Tech Logo Marquee */}
          <div className="mt-10 rounded-2xl border border-blue-100 bg-blue-50/30 py-5">
            <Marquee speedSeconds={34}>
              {ALL_TECHS.map((tech) => (
                <div
                  key={tech}
                  className="inline-flex shrink-0 items-center gap-3 rounded-full border border-slate-200/90 bg-white px-5 py-2.5 text-sm font-semibold text-slate-900 shadow-2xs"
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
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.35, delay: idx * 0.03 }}
              >
                <SpotlightCard className="flex flex-col justify-between gap-4 rounded-2xl border border-slate-200/90 bg-white p-6 transition-all hover:border-blue-300 sm:flex-row sm:items-center">
                  <div className="flex items-center gap-3.5">
                    <span className="font-mono text-sm font-semibold text-slate-400">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <span className="font-mono text-sm font-bold tracking-wider text-blue-800 uppercase">
                      {item.area}
                    </span>
                  </div>

                  <div className="flex flex-wrap items-center gap-2.5 sm:justify-end">
                    {item.technologies.map((tech) => (
                      <div
                        key={tech}
                        className="inline-flex items-center gap-3 rounded-full border border-slate-200 bg-slate-50/90 px-4 py-2 text-sm font-semibold text-slate-900 transition-transform hover:scale-[1.03] hover:border-blue-300 hover:bg-white sm:text-base"
                      >
                        <TechLogo name={tech} className="h-7 w-7 shrink-0" />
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
      <section id="roadmap" className="border-b border-slate-200 bg-blue-50/35 py-20 lg:py-28">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <span className="font-mono text-sm font-semibold tracking-wider text-orange-600 uppercase">
                03 / Delivery Schedule
              </span>
              <h2 className="mt-2 text-4xl font-bold tracking-[-0.02em] text-[#041B4E] sm:text-5xl">
                12-Month Implementation Path
              </h2>
              <p className="mt-4 text-lg text-slate-600">
                Nine connected execution steps from initial feasibility through US pilot
                deployment and full production handover.
              </p>
            </div>
            <div className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-white px-5 py-2.5 font-mono text-sm font-medium text-slate-700">
              <span>Total Duration:</span>
              <span className="font-bold text-blue-800">12 Months</span>
            </div>
          </div>

          <div className="mt-14 grid items-start gap-10 lg:grid-cols-12">
            {/* Left 6 Cols: Connected Vertical Step Path */}
            <div ref={pathContainerRef} className="relative pl-10 sm:pl-12 lg:col-span-6">
              {/* Background Track Line */}
              <div className="absolute top-6 bottom-6 left-4 w-0.5 bg-blue-200/80 sm:left-5" />
              {/* Scroll-Animated Active Blue Path */}
              <motion.div
                style={{ height: pathHeight }}
                className="absolute top-6 left-4 w-0.5 origin-top bg-gradient-to-b from-blue-700 via-blue-600 to-orange-500 sm:left-5"
              />

              <div className="space-y-4">
                {TIMELINE_PHASES.map((phase, idx) => {
                  const Icon = PHASE_ICONS[idx] ?? Compass;
                  const isActive = idx === activePhaseIdx;
                  return (
                    <motion.div
                      key={phase.phase}
                      initial={{ opacity: 0, x: -12 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true, margin: '-40px' }}
                      transition={{ duration: 0.35, delay: idx * 0.03 }}
                      className="relative"
                    >
                      {/* Step Node on the Path */}
                      <button
                        type="button"
                        onClick={() => setActivePhaseIdx(idx)}
                        aria-label={`Select ${phase.phase}`}
                        className={`absolute top-6 -left-10 flex h-8 w-8 items-center justify-center rounded-full border-2 font-mono text-xs font-bold transition-all sm:-left-12 sm:h-10 sm:w-10 sm:text-sm ${
                          isActive
                            ? 'scale-110 border-orange-600 bg-orange-600 text-white shadow-md shadow-orange-600/30'
                            : 'border-[#063B9E] bg-white text-[#062B7A] hover:border-orange-500'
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
                          className={`rounded-2xl border p-5 transition-all ${
                            isActive
                              ? 'border-blue-600 bg-white shadow-md shadow-blue-950/5'
                              : 'border-slate-200/90 bg-white/85 hover:border-blue-300 hover:bg-white'
                          }`}
                        >
                          <div className="flex items-center justify-between gap-3">
                            <div className="flex items-center gap-3">
                              <div
                                className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border ${
                                  isActive
                                    ? 'border-blue-200 bg-blue-50 text-blue-700'
                                    : 'border-slate-200 bg-slate-50 text-slate-600'
                                }`}
                              >
                                <Icon className="h-5 w-5" />
                              </div>
                              <div>
                                <div className="flex items-center gap-2">
                                  <span className="font-mono text-xs font-bold text-blue-700 uppercase">
                                    {phase.phase}
                                  </span>
                                  <span className="text-slate-300">•</span>
                                  <span className="font-mono text-xs font-semibold text-orange-600">
                                    {phase.duration}
                                  </span>
                                </div>
                                <h3 className="mt-0.5 text-lg font-bold tracking-tight text-slate-950">
                                  {phase.title}
                                </h3>
                              </div>
                            </div>

                            <span
                              className={`shrink-0 rounded-full px-3 py-1 font-mono text-xs font-semibold ${
                                isActive
                                  ? 'bg-blue-700 text-white'
                                  : 'border border-blue-100 bg-blue-50 text-blue-800'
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
              <div className="rounded-3xl border border-blue-200/80 bg-white p-4 shadow-xl shadow-blue-950/5 sm:p-6">
                <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                  <div>
                    <span className="font-mono text-xs font-bold text-blue-700 uppercase">
                      {activePhase.phase} — {activePhase.months}
                    </span>
                    <h3 className="mt-1 text-xl font-bold text-slate-950">
                      {activePhase.title}
                    </h3>
                  </div>
                  <span className="rounded-full bg-blue-50 px-3.5 py-1.5 font-mono text-xs font-bold text-blue-800">
                    {activePhase.duration}
                  </span>
                </div>

                {/* Primary Active Stage Image */}
                <div className="mt-4 overflow-hidden rounded-2xl border border-slate-200 bg-slate-50">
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
                  <div className="border-t border-slate-100 bg-white px-4 py-3 text-sm font-medium text-slate-700">
                    {activeVisual.caption}
                  </div>
                </div>

                {/* Side-by-Side Images Strip */}
                <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
                  <button
                    type="button"
                    onClick={() => setActivePhaseIdx(3)}
                    className={`overflow-hidden rounded-xl border-2 text-left transition-all ${
                      activePhaseIdx >= 1 && activePhaseIdx <= 4
                        ? 'border-blue-700 ring-2 ring-blue-700/20'
                        : 'border-slate-200 opacity-80 hover:opacity-100'
                    }`}
                  >
                    <img
                      src="/images/hero-platform.jpg"
                      alt="Enterprise AI & ERP Platform"
                      className="aspect-[4/3] w-full object-cover"
                    />
                    <div className="bg-slate-50 px-2.5 py-1.5 text-xs font-semibold text-slate-800">
                      ERP &amp; AI Core
                    </div>
                  </button>

                  <button
                    type="button"
                    onClick={() => setActivePhaseIdx(5)}
                    className={`overflow-hidden rounded-xl border-2 text-left transition-all ${
                      activePhaseIdx === 5
                        ? 'border-blue-700 ring-2 ring-blue-700/20'
                        : 'border-slate-200 opacity-80 hover:opacity-100'
                    }`}
                  >
                    <img
                      src="/images/phase-mobile.jpg"
                      alt="iOS and Android Enterprise Mobile Suite"
                      className="aspect-[4/3] w-full object-cover"
                    />
                    <div className="bg-slate-50 px-2.5 py-1.5 text-xs font-semibold text-slate-800">
                      Mobile Apps
                    </div>
                  </button>

                  <button
                    type="button"
                    onClick={() => setActivePhaseIdx(6)}
                    className={`overflow-hidden rounded-xl border-2 text-left transition-all ${
                      activePhaseIdx === 6
                        ? 'border-blue-700 ring-2 ring-blue-700/20'
                        : 'border-slate-200 opacity-80 hover:opacity-100'
                    }`}
                  >
                    <img
                      src="/images/phase-security.jpg"
                      alt="Cybersecurity & Automated QA Testing"
                      className="aspect-[4/3] w-full object-cover"
                    />
                    <div className="bg-slate-50 px-2.5 py-1.5 text-xs font-semibold text-slate-800">
                      Security &amp; QA
                    </div>
                  </button>

                  <button
                    type="button"
                    onClick={() => setActivePhaseIdx(7)}
                    className={`overflow-hidden rounded-xl border-2 text-left transition-all ${
                      activePhaseIdx === 0 || activePhaseIdx >= 7
                        ? 'border-blue-700 ring-2 ring-blue-700/20'
                        : 'border-slate-200 opacity-80 hover:opacity-100'
                    }`}
                  >
                    <img
                      src="/images/team-workspace.jpg"
                      alt="US Pilot & Launch Team"
                      className="aspect-[4/3] w-full object-cover"
                    />
                    <div className="bg-slate-50 px-2.5 py-1.5 text-xs font-semibold text-slate-800">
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
