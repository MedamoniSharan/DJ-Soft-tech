import { motion } from 'framer-motion';
import {
  Layers,
  Cpu,
  Users,
  Cloud,
  ShieldCheck,
  Smartphone,
  Activity,
  Database,
  Lock,
  Workflow,
  BarChart3,
  BellRing,
} from 'lucide-react';

/**
 * Large architectural visual preview for each of the 6 core services (Modules A-F)
 */
export function ServiceVisual({ moduleId }: { moduleId: string }) {
  switch (moduleId) {
    case 'erp':
      return (
        <div className="grid grid-cols-3 gap-3 rounded-2xl border border-blue-400/20 bg-gradient-to-br from-blue-950/90 to-slate-900/90 p-5">
          <div className="rounded-xl border border-white/10 bg-white/5 p-3.5">
            <BarChart3 className="h-7 w-7 text-blue-400" />
            <div className="mt-2 text-sm font-semibold text-white">General Ledger</div>
            <div className="mt-1 font-mono text-xs text-emerald-400">Real-Time Sync</div>
          </div>
          <div className="rounded-xl border border-white/10 bg-white/5 p-3.5">
            <Layers className="h-7 w-7 text-orange-400" />
            <div className="mt-2 text-sm font-semibold text-white">Procurement</div>
            <div className="mt-1 font-mono text-xs text-blue-300">Automated POs</div>
          </div>
          <div className="rounded-xl border border-white/10 bg-white/5 p-3.5">
            <Database className="h-7 w-7 text-blue-300" />
            <div className="mt-2 text-sm font-semibold text-white">Inventory</div>
            <div className="mt-1 font-mono text-xs text-slate-300">Multi-Site</div>
          </div>
        </div>
      );

    case 'ai':
      return (
        <div className="flex flex-col gap-3 rounded-2xl border border-blue-400/20 bg-gradient-to-br from-blue-950/90 to-slate-900/90 p-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-4">
            <motion.div
              animate={{ scale: [1, 1.06, 1] }}
              transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
              className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-blue-600/30 text-blue-300 ring-1 ring-blue-400/40"
            >
              <Cpu className="h-8 w-8" />
            </motion.div>
            <div>
              <div className="text-base font-semibold text-white">
                Neural Document &amp; Forecast Engine
              </div>
              <div className="mt-0.5 text-sm text-slate-300">
                OpenAI APIs + PyTorch predictive pipelines
              </div>
            </div>
          </div>
          <div className="inline-flex items-center gap-2 rounded-full bg-orange-500/20 px-3.5 py-1.5 font-mono text-xs font-semibold text-orange-300">
            <Workflow className="h-4 w-4" />
            <span>99.4% Extraction</span>
          </div>
        </div>
      );

    case 'crm':
      return (
        <div className="grid grid-cols-3 gap-3 rounded-2xl border border-blue-400/20 bg-gradient-to-br from-blue-950/90 to-slate-900/90 p-5">
          <div className="rounded-xl border border-white/10 bg-white/5 p-3.5">
            <Users className="h-7 w-7 text-blue-400" />
            <div className="mt-2 text-sm font-semibold text-white">Lead Scoring</div>
            <div className="mt-1 font-mono text-xs text-blue-300">AI Ranked</div>
          </div>
          <div className="rounded-xl border border-white/10 bg-white/5 p-3.5">
            <Activity className="h-7 w-7 text-emerald-400" />
            <div className="mt-2 text-sm font-semibold text-white">Sales Pipeline</div>
            <div className="mt-1 font-mono text-xs text-emerald-300">+34% Velocity</div>
          </div>
          <div className="rounded-xl border border-white/10 bg-white/5 p-3.5">
            <BarChart3 className="h-7 w-7 text-orange-400" />
            <div className="mt-2 text-sm font-semibold text-white">Retention</div>
            <div className="mt-1 font-mono text-xs text-slate-300">360° Analytics</div>
          </div>
        </div>
      );

    case 'cloud':
      return (
        <div className="flex flex-col gap-3 rounded-2xl border border-blue-400/20 bg-gradient-to-br from-blue-950/90 to-slate-900/90 p-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-4">
            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-blue-600/30 text-blue-300 ring-1 ring-blue-400/40">
              <Cloud className="h-8 w-8" />
            </div>
            <div>
              <div className="text-base font-semibold text-white">
                Multi-Region AWS &amp; Azure Mesh
              </div>
              <div className="mt-0.5 text-sm text-slate-300">
                Kubernetes auto-scaling &amp; automated failover
              </div>
            </div>
          </div>
          <div className="rounded-full bg-emerald-500/20 px-3.5 py-1.5 font-mono text-xs font-semibold text-emerald-300">
            99.99% SLA Uptime
          </div>
        </div>
      );

    case 'security':
      return (
        <div className="flex flex-col gap-3 rounded-2xl border border-blue-400/20 bg-gradient-to-br from-blue-950/90 to-slate-900/90 p-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-4">
            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-blue-600/30 text-blue-300 ring-1 ring-blue-400/40">
              <ShieldCheck className="h-8 w-8" />
            </div>
            <div>
              <div className="text-base font-semibold text-white">
                Zero-Trust Enterprise Perimeter
              </div>
              <div className="mt-0.5 text-sm text-slate-300">
                OAuth 2.0, MFA, RBAC &amp; AES-256 Encryption
              </div>
            </div>
          </div>
          <div className="inline-flex items-center gap-2 rounded-full bg-blue-500/20 px-3.5 py-1.5 font-mono text-xs font-semibold text-blue-200">
            <Lock className="h-4 w-4" />
            <span>SOC 2 Ready</span>
          </div>
        </div>
      );

    case 'mobile':
    default:
      return (
        <div className="flex flex-col gap-3 rounded-2xl border border-blue-400/20 bg-gradient-to-br from-blue-950/90 to-slate-900/90 p-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-4">
            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-blue-600/30 text-blue-300 ring-1 ring-blue-400/40">
              <Smartphone className="h-8 w-8" />
            </div>
            <div>
              <div className="text-base font-semibold text-white">
                iOS &amp; Android Executive Suite
              </div>
              <div className="mt-0.5 text-sm text-slate-300">
                Employee, Management &amp; Customer Portals
              </div>
            </div>
          </div>
          <div className="inline-flex items-center gap-2 rounded-full bg-orange-500/20 px-3.5 py-1.5 font-mono text-xs font-semibold text-orange-300">
            <BellRing className="h-4 w-4" />
            <span>Live Push Alerts</span>
          </div>
        </div>
      );
  }
}
