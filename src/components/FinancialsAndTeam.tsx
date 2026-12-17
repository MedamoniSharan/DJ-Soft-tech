import { useState } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2 } from 'lucide-react';
import {
  BUDGET_ITEMS,
  PAYMENT_MILESTONES,
  TEAM_ROLES,
  SUPPORT_SERVICES,
} from '../data/companyData';

const RING_COLORS = [
  '#3B82F6', // Electric Blue (8.00)
  '#2563EB', // Royal Blue (6.00)
  '#0EA5E9', // Sky Blue (4.50)
  '#6366F1', // Indigo (4.00)
  '#F97316', // Signal Orange (3.50)
  '#818CF8', // Soft Indigo (3.00)
  '#38BDF8', // Cyan Blue (2.50)
  '#FB923C', // Warm Orange (2.50)
  '#F59E0B', // Amber Gold (2.40)
  '#60A5FA', // Light Blue (2.00)
  '#94A3B8', // Cool Slate (1.60)
];

const SORTED_BUDGET = [...BUDGET_ITEMS].sort((a, b) => b.budgetCr - a.budgetCr);

const CUMULATIVE_MILESTONES = PAYMENT_MILESTONES.reduce<
  Array<{
    milestone: string;
    percentage: number;
    cumulativePct: number;
    amount: string;
    cumulativeCr: number;
  }>
>((acc, item) => {
  const prevPct = acc.length > 0 ? acc[acc.length - 1].cumulativePct : 0;
  const prevCr = acc.length > 0 ? acc[acc.length - 1].cumulativeCr : 0;
  const numCr = Number(item.amount.replace(/[^0-9.]/g, ''));
  acc.push({
    ...item,
    cumulativePct: prevPct + item.percentage,
    cumulativeCr: prevCr + numCr,
  });
  return acc;
}, []);

export function FinancialsAndTeam() {
  const [hoveredBudgetIdx, setHoveredBudgetIdx] = useState<number | null>(null);
  const [hoveredMilestoneIdx, setHoveredMilestoneIdx] = useState<number>(
    CUMULATIVE_MILESTONES.length - 1
  );

  const radius = 84;
  const circumference = 2 * Math.PI * radius;
  let runningOffset = 0;

  const activeBudget =
    hoveredBudgetIdx !== null ? SORTED_BUDGET[hoveredBudgetIdx] : null;
  const activeMilestone = CUMULATIVE_MILESTONES[hoveredMilestoneIdx];

  const chartW = 560;
  const chartH = 210;
  const padX = 28;
  const padY = 26;
  const usableW = chartW - padX * 2;
  const usableH = chartH - padY * 2;

  const points = CUMULATIVE_MILESTONES.map((m, i) => {
    const x = padX + (i / (CUMULATIVE_MILESTONES.length - 1)) * usableW;
    const y = padY + usableH - (m.cumulativePct / 100) * usableH;
    return { x, y, ...m };
  });

  const linePath = points
    .map((p, idx) => `${idx === 0 ? 'M' : 'L'} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`)
    .join(' ');
  const areaPath = `${linePath} L ${points[points.length - 1].x.toFixed(1)} ${(
    chartH - padY
  ).toFixed(1)} L ${points[0].x.toFixed(1)} ${(chartH - padY).toFixed(1)} Z`;

  return (
    <section
      id="financials"
      className="relative border-b border-white/10 bg-[#050914] py-20 text-white lg:py-28"
    >
      <div className="pointer-events-none absolute top-1/4 right-1/4 h-96 w-96 rounded-full bg-blue-600/10 blur-[130px]" />
      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <span className="font-mono text-sm font-semibold tracking-wider text-orange-400 uppercase">
            04 / Financial Architecture
          </span>
          <h2 className="mt-2 text-4xl font-bold tracking-[-0.02em] text-white sm:text-5xl">
            ₹40 Crore Capital &amp; Milestone Plan
          </h2>
          <p className="mt-4 text-lg text-slate-300">
            Component-wise investment distribution and deliverable-linked payment progression.
          </p>
        </div>

        {/* Two Glassmorphic Apple-Style Graphs Side-by-Side */}
        <div className="mt-12 grid gap-6 lg:grid-cols-12">
          {/* Graph 1: Segmented Donut Ring */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="rounded-3xl border border-white/10 bg-white/[0.04] p-6 backdrop-blur-xl sm:p-8 lg:col-span-6"
          >
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-xl font-bold tracking-tight text-white">
                  Budget Allocation
                </h3>
                <p className="mt-0.5 text-sm text-slate-400">
                  Hover any segment to inspect component share
                </p>
              </div>
              <span className="rounded-full border border-white/15 bg-white/10 px-3.5 py-1 font-mono text-xs font-bold text-blue-300">
                11 Components
              </span>
            </div>

            <div className="mt-6 flex flex-col items-center gap-6 sm:flex-row">
              {/* Donut SVG */}
              <div className="relative flex h-52 w-52 shrink-0 items-center justify-center">
                <svg viewBox="0 0 220 220" className="h-full w-full -rotate-90">
                  <circle
                    cx="110"
                    cy="110"
                    r={radius}
                    fill="none"
                    stroke="rgba(255,255,255,0.08)"
                    strokeWidth="22"
                  />
                  {SORTED_BUDGET.map((item, idx) => {
                    const fraction = item.budgetCr / 40;
                    const segLen = Math.max(fraction * circumference - 3, 2);
                    const dashArray = `${segLen} ${circumference}`;
                    const dashOffset = -runningOffset;
                    runningOffset += fraction * circumference;
                    const isHovered = hoveredBudgetIdx === idx;
                    const isDimmed = hoveredBudgetIdx !== null && !isHovered;

                    return (
                      <motion.circle
                        key={item.no}
                        cx="110"
                        cy="110"
                        r={radius}
                        fill="none"
                        stroke={RING_COLORS[idx % RING_COLORS.length]}
                        strokeWidth={isHovered ? 26 : 22}
                        strokeDasharray={dashArray}
                        strokeDashoffset={dashOffset}
                        strokeLinecap="round"
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: isDimmed ? 0.3 : 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.25 }}
                        onMouseEnter={() => setHoveredBudgetIdx(idx)}
                        onMouseLeave={() => setHoveredBudgetIdx(null)}
                        className="cursor-pointer transition-all"
                      />
                    );
                  })}
                </svg>

                {/* Center Readout */}
                <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center px-4 text-center">
                  <span className="font-mono text-xs font-semibold text-slate-400 uppercase">
                    {activeBudget
                      ? `${((activeBudget.budgetCr / 40) * 100).toFixed(1)}% Share`
                      : 'Total Value'}
                  </span>
                  <span className="mt-0.5 font-mono text-2xl font-bold tracking-tight text-white">
                    {activeBudget ? activeBudget.display : '₹40.00 Cr'}
                  </span>
                  <span className="mt-1 line-clamp-2 max-w-[120px] text-[11px] leading-tight font-medium text-slate-400">
                    {activeBudget ? activeBudget.component : 'All 11 Categories'}
                  </span>
                </div>
              </div>

              {/* Clean Compact Legend */}
              <div className="grid w-full grid-cols-1 gap-1.5">
                {SORTED_BUDGET.map((item, idx) => {
                  const isHovered = hoveredBudgetIdx === idx;
                  return (
                    <button
                      key={item.no}
                      type="button"
                      onMouseEnter={() => setHoveredBudgetIdx(idx)}
                      onMouseLeave={() => setHoveredBudgetIdx(null)}
                      onClick={() => setHoveredBudgetIdx(isHovered ? null : idx)}
                      className={`flex items-center justify-between rounded-xl px-3 py-1.5 text-left transition-colors ${
                        isHovered
                          ? 'bg-white/10 ring-1 ring-blue-400/50'
                          : 'hover:bg-white/[0.05]'
                      }`}
                    >
                      <div className="flex min-w-0 items-center gap-2.5">
                        <span
                          className="h-2.5 w-2.5 shrink-0 rounded-full"
                          style={{ backgroundColor: RING_COLORS[idx % RING_COLORS.length] }}
                        />
                        <span className="truncate text-xs font-medium text-slate-300 sm:text-sm">
                          {item.component}
                        </span>
                      </div>
                      <span className="ml-3 shrink-0 font-mono text-xs font-bold text-white sm:text-sm">
                        {item.display}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </motion.div>

          {/* Graph 2: Cumulative Payment Milestone Curve */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-between rounded-3xl border border-white/10 bg-white/[0.04] p-6 backdrop-blur-xl sm:p-8 lg:col-span-6"
          >
            <div>
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-xl font-bold tracking-tight text-white">
                    Payment Milestones
                  </h3>
                  <p className="mt-0.5 text-sm text-slate-400">
                    Cumulative release across 7 verified deliverables
                  </p>
                </div>
                <span className="rounded-full border border-white/15 bg-white/10 px-3.5 py-1 font-mono text-xs font-bold text-orange-300">
                  100% / ₹40 Cr
                </span>
              </div>

              {/* Active Milestone Metric Banner */}
              <div className="mt-5 flex items-center justify-between rounded-2xl border border-blue-500/30 bg-blue-950/40 px-5 py-3.5">
                <div>
                  <div className="font-mono text-xs font-semibold text-orange-400 uppercase">
                    Milestone 0{hoveredMilestoneIdx + 1} • {activeMilestone.percentage}% Tranche
                  </div>
                  <div className="mt-0.5 text-base font-bold text-white">
                    {activeMilestone.milestone}
                  </div>
                </div>
                <div className="text-right">
                  <div className="font-mono text-xl font-bold text-blue-300">
                    {activeMilestone.amount}
                  </div>
                  <div className="font-mono text-xs text-slate-400">
                    {activeMilestone.cumulativePct}% Cumulative
                  </div>
                </div>
              </div>

              {/* Smooth Area + Line Chart */}
              <div className="mt-5 rounded-2xl border border-white/10 bg-[#050914]/70 p-4">
                <svg viewBox={`0 0 ${chartW} ${chartH}`} className="w-full overflow-visible">
                  <defs>
                    <linearGradient id="milestoneAreaGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#3B82F6" stopOpacity="0.38" />
                      <stop offset="100%" stopColor="#3B82F6" stopOpacity="0.01" />
                    </linearGradient>
                  </defs>

                  {/* Horizontal reference grid */}
                  {[0, 25, 50, 75, 100].map((pct) => {
                    const y = padY + usableH - (pct / 100) * usableH;
                    return (
                      <g key={pct}>
                        <line
                          x1={padX}
                          y1={y}
                          x2={chartW - padX}
                          y2={y}
                          stroke="rgba(255,255,255,0.08)"
                          strokeDasharray="4 4"
                        />
                        <text
                          x={padX - 6}
                          y={y + 4}
                          textAnchor="end"
                          className="fill-slate-500 font-mono text-[10px]"
                        >
                          {pct}%
                        </text>
                      </g>
                    );
                  })}

                  {/* Gradient Area */}
                  <motion.path
                    d={areaPath}
                    fill="url(#milestoneAreaGrad)"
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                  />

                  {/* Crisp Curve Line */}
                  <motion.path
                    d={linePath}
                    fill="none"
                    stroke="#60A5FA"
                    strokeWidth="3"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    initial={{ pathLength: 0 }}
                    whileInView={{ pathLength: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
                  />

                  {/* Interactive Data Nodes */}
                  {points.map((pt, idx) => {
                    const isSelected = idx === hoveredMilestoneIdx;
                    return (
                      <g
                        key={pt.milestone}
                        onMouseEnter={() => setHoveredMilestoneIdx(idx)}
                        onClick={() => setHoveredMilestoneIdx(idx)}
                        className="cursor-pointer"
                      >
                        <circle cx={pt.x} cy={pt.y} r="14" fill="transparent" />
                        <circle
                          cx={pt.x}
                          cy={pt.y}
                          r={isSelected ? 7 : 5}
                          fill={isSelected ? '#F97316' : '#050914'}
                          stroke={isSelected ? '#FFFFFF' : '#60A5FA'}
                          strokeWidth="3"
                        />
                        <text
                          x={pt.x}
                          y={chartH - 4}
                          textAnchor="middle"
                          className={`font-mono text-[11px] font-semibold ${
                            isSelected ? 'fill-orange-400' : 'fill-slate-500'
                          }`}
                        >
                          M{idx + 1}
                        </text>
                      </g>
                    );
                  })}
                </svg>
              </div>
            </div>

            {/* Interactive Milestone Pills */}
            <div className="mt-4 flex flex-wrap gap-2">
              {CUMULATIVE_MILESTONES.map((m, idx) => (
                <button
                  key={m.milestone}
                  type="button"
                  onClick={() => setHoveredMilestoneIdx(idx)}
                  className={`rounded-full px-3.5 py-1.5 font-mono text-xs font-semibold transition-all ${
                    hoveredMilestoneIdx === idx
                      ? 'bg-blue-600 text-white shadow-md shadow-blue-600/30'
                      : 'border border-white/15 bg-white/5 text-slate-300 hover:border-blue-400/50'
                  }`}
                >
                  M{idx + 1}: {m.amount}
                </button>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Clean Bottom Bento Row: Team Capacity + 12-Month Support */}
        <div className="mt-6 grid gap-6 lg:grid-cols-12">
          <div className="rounded-3xl border border-white/10 bg-white/[0.04] p-6 backdrop-blur-xl sm:p-8 lg:col-span-7">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h3 className="text-xl font-bold text-white">Proposed Human Resources</h3>
                <p className="text-sm text-slate-400">
                  40–55 dedicated engineering &amp; delivery specialists
                </p>
              </div>
              <span className="rounded-full border border-white/15 bg-white/10 px-4 py-1.5 font-mono text-xs font-bold text-blue-300">
                47 Core Roles
              </span>
            </div>

            {/* Apple Storage-Style Stacked Proportional Bar */}
            <div className="mt-5 flex h-3.5 w-full overflow-hidden rounded-full bg-white/10 p-0.5">
              <div
                className="h-full rounded-l-full bg-blue-500"
                style={{ width: '34%' }}
                title="Software & Architects (16)"
              />
              <div
                className="mx-0.5 h-full bg-sky-400"
                style={{ width: '21%' }}
                title="AI/ML & Cloud (10)"
              />
              <div
                className="mr-0.5 h-full bg-indigo-400"
                style={{ width: '19%' }}
                title="QA & Cybersecurity (9)"
              />
              <div
                className="h-full rounded-r-full bg-orange-500"
                style={{ width: '26%' }}
                title="PM, BA, UI/UX & Support (12)"
              />
            </div>

            <div className="mt-5 flex flex-wrap gap-2">
              {TEAM_ROLES.map((t) => (
                <div
                  key={t.role}
                  className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.05] px-3.5 py-1.5 text-sm font-medium text-slate-200"
                >
                  <span>{t.role}</span>
                  <span className="font-mono text-xs font-bold text-blue-300">{t.count}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-3xl border border-white/10 bg-white/[0.04] p-6 backdrop-blur-xl sm:p-8 lg:col-span-5">
            <div className="flex items-center justify-between">
              <h3 className="text-xl font-bold text-white">Post-Implementation Support</h3>
              <span className="rounded-full bg-orange-500/20 px-3.5 py-1 font-mono text-xs font-bold text-orange-300">
                12 Months
              </span>
            </div>
            <p className="mt-2 text-sm text-slate-400">
              Comprehensive warranty and production operations following US launch.
            </p>
            <ul className="mt-5 space-y-3">
              {SUPPORT_SERVICES.map((service) => (
                <li
                  key={service}
                  className="flex items-start gap-3 text-sm font-medium text-slate-200 sm:text-base"
                >
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-blue-400" />
                  <span>{service}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
