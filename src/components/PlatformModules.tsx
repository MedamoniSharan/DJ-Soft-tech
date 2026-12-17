import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Layers,
  Cpu,
  Users,
  Cloud,
  Shield,
  Smartphone,
  Check,
  ArrowRight,
} from 'lucide-react';
import { PLATFORM_MODULES, OBJECTIVES, DELIVERABLES } from '../data/companyData';
import { ServiceVisual } from './ServiceVisual';
import { SpotlightCard } from './MotionPrimitives';

const MODULE_ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  erp: Layers,
  ai: Cpu,
  crm: Users,
  cloud: Cloud,
  security: Shield,
  mobile: Smartphone,
};

export function PlatformModules() {
  const [activeId, setActiveId] = useState<string>(PLATFORM_MODULES[0].id);
  const activeModule =
    PLATFORM_MODULES.find((m) => m.id === activeId) ?? PLATFORM_MODULES[0];
  const ActiveIcon = MODULE_ICONS[activeModule.id] ?? Layers;

  return (
    <section id="platform" className="relative border-b border-white/10 bg-[#070C1B] py-20 text-white lg:py-28">
      <div className="pointer-events-none absolute top-0 right-1/4 h-80 w-80 rounded-full bg-blue-600/10 blur-[120px]" />
      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <span className="font-mono text-sm font-semibold tracking-wider text-orange-400 uppercase">
              01 / Platform Services
            </span>
            <h2 className="mt-3 text-4xl font-bold tracking-[-0.02em] text-white sm:text-5xl">
              Six integrated modules built for scale.
            </h2>
          </div>
          <p className="max-w-md text-base leading-relaxed text-slate-300">
            A unified digital environment for financial operations, AI automation, customer
            pipelines, and executive intelligence.
          </p>
        </div>

        {/* Interactive Service Switcher with Large Icons & Visual Previews */}
        <div className="mt-12 grid gap-6 lg:grid-cols-12">
          <div className="flex flex-col gap-3 lg:col-span-5">
            {PLATFORM_MODULES.map((mod, idx) => {
              const Icon = MODULE_ICONS[mod.id] ?? Layers;
              const isActive = mod.id === activeId;
              return (
                <motion.button
                  key={mod.id}
                  type="button"
                  onClick={() => setActiveId(mod.id)}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.45,
                    delay: idx * 0.08,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className={`group relative flex items-center justify-between rounded-2xl border px-5 py-4 text-left backdrop-blur-md transition-all ${
                    isActive
                      ? 'border-blue-500/60 bg-gradient-to-r from-blue-600/20 to-indigo-600/10 text-white shadow-lg shadow-blue-950/50'
                      : 'border-white/10 bg-white/[0.03] text-slate-300 hover:border-white/25 hover:bg-white/[0.06] hover:text-white'
                  }`}
                >
                  <div className="flex items-center gap-4">
                    <span
                      className={`font-mono text-sm font-bold ${
                        isActive ? 'text-orange-400' : 'text-slate-500'
                      }`}
                    >
                      0{idx + 1}
                    </span>
                    <div
                      className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border transition-transform group-hover:scale-105 ${
                        isActive
                          ? 'border-blue-400/50 bg-blue-500/20 text-blue-300'
                          : 'border-white/15 bg-white/5 text-slate-400'
                      }`}
                    >
                      <Icon className="h-7 w-7" />
                    </div>
                    <div>
                      <div className="text-lg font-bold tracking-tight">{mod.shortTitle}</div>
                      <div className="font-mono text-xs text-slate-400">{mod.code}</div>
                    </div>
                  </div>
                  <ArrowRight
                    className={`h-5 w-5 transition-transform ${
                      isActive
                        ? 'translate-x-0 text-blue-400'
                        : '-translate-x-1 opacity-0 group-hover:translate-x-0 group-hover:opacity-70'
                    }`}
                  />
                </motion.button>
              );
            })}
          </div>

          <div className="lg:col-span-7">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeModule.id}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -14 }}
                transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                className="flex h-full flex-col justify-between rounded-3xl border border-white/15 bg-white/[0.04] p-7 backdrop-blur-sm sm:p-9"
              >
                <div>
                  <div className="flex items-start justify-between gap-4 border-b border-white/10 pb-6">
                    <div>
                      <span className="inline-flex items-center gap-2 rounded-full bg-blue-500/20 px-3.5 py-1 font-mono text-xs font-semibold text-blue-300">
                        {activeModule.code}
                      </span>
                      <h3 className="mt-3 text-2xl font-bold tracking-tight text-white sm:text-3xl">
                        {activeModule.title}
                      </h3>
                    </div>
                    {/* Big Service Emblem */}
                    <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-2xl border border-blue-400/40 bg-blue-600/25 text-blue-300 shadow-inner">
                      <ActiveIcon className="h-10 w-10" />
                    </div>
                  </div>

                  {/* Large Architectural Visual Preview for the Selected Service */}
                  <div className="mt-6">
                    <ServiceVisual moduleId={activeModule.id} />
                  </div>

                  <p className="mt-6 text-base leading-relaxed text-slate-200 sm:text-lg">
                    {activeModule.summary}
                  </p>

                  <div className="mt-6">
                    <div className="font-mono text-xs font-semibold tracking-wider text-blue-300 uppercase">
                      Included Capabilities
                    </div>
                    <div className="mt-3 grid gap-3 sm:grid-cols-2">
                      {activeModule.capabilities.map((cap) => (
                        <div
                          key={cap}
                          className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 text-base font-medium text-white"
                        >
                          <Check className="h-5 w-5 shrink-0 text-blue-400" />
                          <span>{cap}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="mt-8 flex items-center justify-between border-t border-white/10 pt-5 text-sm text-slate-300">
                  <span>API-first &amp; role-based enterprise access</span>
                  <span className="font-mono font-semibold text-orange-400">USA Ready</span>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* 8 Strategic Objectives */}
        <div className="mt-14 rounded-3xl border border-white/10 bg-white/[0.03] p-6 sm:p-8">
          <div className="flex flex-col justify-between gap-2 border-b border-white/10 pb-4 sm:flex-row sm:items-center">
            <h3 className="text-xl font-bold text-white">Strategic Project Objectives</h3>
            <span className="font-mono text-sm text-blue-300">8 Core Outcomes</span>
          </div>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {OBJECTIVES.map((obj, idx) => (
              <motion.div
                key={obj}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.45,
                  delay: idx * 0.07,
                  ease: [0.16, 1, 0.3, 1],
                }}
              >
                <SpotlightCard
                  spotlightColor="rgba(59, 130, 246, 0.18)"
                  className="h-full rounded-2xl border border-white/10 bg-white/[0.02] p-5 transition-colors hover:border-blue-500/40"
                >
                  <span className="font-mono text-sm font-bold text-orange-400">
                    0{idx + 1}
                  </span>
                  <p className="mt-2 text-base leading-relaxed font-medium text-slate-100">{obj}</p>
                </SpotlightCard>
              </motion.div>
            ))}
          </div>
        </div>

        {/* 12 Project Deliverables Bento Strip */}
        <div className="mt-8 rounded-3xl border border-white/10 bg-white/[0.03] p-6 sm:p-8">
          <div className="flex flex-col justify-between gap-2 border-b border-white/10 pb-4 sm:flex-row sm:items-center">
            <h3 className="text-xl font-bold text-white">Key Project Deliverables</h3>
            <span className="font-mono text-sm text-orange-400">12 Production Artifacts</span>
          </div>
          <div className="mt-5 flex flex-wrap gap-2.5">
            {DELIVERABLES.map((item, idx) => (
              <motion.div
                key={item}
                initial={{ opacity: 0, scale: 0.94 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.35, delay: idx * 0.04 }}
                className="inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-white/[0.04] px-4 py-2 text-sm font-medium text-slate-200 transition-colors hover:border-blue-400/50 hover:bg-white/[0.08]"
              >
                <span className="font-mono text-xs font-bold text-blue-400">
                  {String(idx + 1).padStart(2, '0')}
                </span>
                <span>{item}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
