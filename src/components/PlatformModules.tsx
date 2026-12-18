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
    <section id="platform" className="border-b border-[#E2E8F0] bg-white py-20 lg:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <span className="font-mono text-sm font-semibold tracking-wider text-[#0369A1] uppercase">
              01 / Platform Services
            </span>
            <h2 className="mt-3 text-4xl font-bold tracking-[-0.02em] text-[#020617] sm:text-5xl">
              Six integrated modules built for scale.
            </h2>
          </div>
          <p className="max-w-md text-base leading-relaxed text-[#475569]">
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
                  className={`group relative flex items-center justify-between rounded-2xl border px-5 py-4 text-left transition-all ${
                    isActive
                      ? 'border-[#0369A1] bg-[#F8FAFC] text-[#020617] shadow-sm'
                      : 'border-[#E2E8F0] bg-white text-[#334155] hover:border-[#0369A1]/40 hover:bg-[#F8FAFC]'
                  }`}
                >
                  <div className="flex items-center gap-4">
                    <span
                      className={`font-mono text-sm font-bold ${
                        isActive ? 'text-[#0369A1]' : 'text-[#94A3B8]'
                      }`}
                    >
                      0{idx + 1}
                    </span>
                    <div
                      className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border transition-transform group-hover:scale-105 ${
                        isActive
                          ? 'border-[#0369A1]/30 bg-[#0369A1] text-white'
                          : 'border-[#E2E8F0] bg-[#F8FAFC] text-[#0F172A]'
                      }`}
                    >
                      <Icon className="h-7 w-7" />
                    </div>
                    <div>
                      <div className="text-lg font-bold tracking-tight">{mod.shortTitle}</div>
                      <div className="font-mono text-xs text-[#475569]">{mod.code}</div>
                    </div>
                  </div>
                  <ArrowRight
                    className={`h-5 w-5 transition-transform ${
                      isActive
                        ? 'translate-x-0 text-[#0369A1]'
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
                className="flex h-full flex-col justify-between rounded-3xl border border-[#E2E8F0] bg-[#F8FAFC] p-7 sm:p-9"
              >
                <div>
                  <div className="flex items-start justify-between gap-4 border-b border-[#E2E8F0] pb-6">
                    <div>
                      <span className="inline-flex items-center gap-2 rounded-full bg-[#0369A1]/10 px-3.5 py-1 font-mono text-xs font-semibold text-[#0369A1]">
                        {activeModule.code}
                      </span>
                      <h3 className="mt-3 text-2xl font-bold tracking-tight text-[#020617] sm:text-3xl">
                        {activeModule.title}
                      </h3>
                    </div>
                    <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-2xl border border-[#E2E8F0] bg-white text-[#0369A1] shadow-2xs">
                      <ActiveIcon className="h-10 w-10" />
                    </div>
                  </div>

                  <div className="mt-6">
                    <ServiceVisual moduleId={activeModule.id} />
                  </div>

                  <p className="mt-6 text-base leading-relaxed text-[#334155] sm:text-lg">
                    {activeModule.summary}
                  </p>

                  <div className="mt-6">
                    <div className="font-mono text-xs font-semibold tracking-wider text-[#0369A1] uppercase">
                      Included Capabilities
                    </div>
                    <div className="mt-3 grid gap-3 sm:grid-cols-2">
                      {activeModule.capabilities.map((cap) => (
                        <div
                          key={cap}
                          className="flex items-center gap-3 rounded-xl border border-[#E2E8F0] bg-white px-4 py-3 text-base font-medium text-[#020617]"
                        >
                          <Check className="h-5 w-5 shrink-0 text-[#0369A1]" />
                          <span>{cap}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="mt-8 flex items-center justify-between border-t border-[#E2E8F0] pt-5 text-sm text-[#475569]">
                  <span>API-first &amp; role-based enterprise access</span>
                  <span className="font-mono font-semibold text-[#0F172A]">USA Ready</span>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* 8 Strategic Objectives */}
        <div className="mt-14 rounded-3xl border border-[#E2E8F0] bg-[#F8FAFC] p-6 sm:p-8">
          <div className="flex flex-col justify-between gap-2 border-b border-[#E2E8F0] pb-4 sm:flex-row sm:items-center">
            <h3 className="text-xl font-bold text-[#020617]">Strategic Project Objectives</h3>
            <span className="font-mono text-sm font-semibold text-[#0369A1]">8 Core Outcomes</span>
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
                  spotlightColor="rgba(3, 105, 161, 0.08)"
                  className="h-full rounded-2xl border border-[#E2E8F0] bg-white p-5 transition-colors hover:border-[#0369A1]/40"
                >
                  <span className="font-mono text-sm font-bold text-[#0369A1]">
                    0{idx + 1}
                  </span>
                  <p className="mt-2 text-base leading-relaxed font-medium text-[#0F172A]">
                    {obj}
                  </p>
                </SpotlightCard>
              </motion.div>
            ))}
          </div>
        </div>

        {/* 12 Project Deliverables Bento Strip */}
        <div className="mt-8 rounded-3xl border border-[#E2E8F0] bg-[#F8FAFC] p-6 sm:p-8">
          <div className="flex flex-col justify-between gap-2 border-b border-[#E2E8F0] pb-4 sm:flex-row sm:items-center">
            <h3 className="text-xl font-bold text-[#020617]">Key Project Deliverables</h3>
            <span className="font-mono text-sm font-semibold text-[#0369A1]">
              12 Production Artifacts
            </span>
          </div>
          <div className="mt-5 flex flex-wrap gap-2.5">
            {DELIVERABLES.map((item, idx) => (
              <motion.div
                key={item}
                initial={{ opacity: 0, scale: 0.94 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.35, delay: idx * 0.04 }}
                className="inline-flex items-center gap-2.5 rounded-full border border-[#E2E8F0] bg-white px-4 py-2 text-sm font-medium text-[#0F172A] transition-colors hover:border-[#0369A1]"
              >
                <span className="font-mono text-xs font-bold text-[#0369A1]">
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
