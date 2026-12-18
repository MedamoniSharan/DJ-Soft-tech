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
  '#0F172A', // Executive Navy (8.00)
  '#0369A1', // Ocean Blue (6.00)
  '#0284C7', // Crisp Blue (4.50)
  '#0EA5E9', // Sky Blue (4.00)
  '#38BDF8', // Cyan (3.50)
  '#1E293B', // Deep Slate (3.00)
  '#334155', // Slate (2.50)
  '#475569', // Muted Slate (2.50)
  '#64748B', // Steel (2.40)
  '#94A3B8', // Light Steel (2.00)
  '#CBD5E1', // Ice Slate (1.60)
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
      className="relative border-b border-[#E2E8F0] bg-[#F8FAFC] py-20 lg:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <span className="font-mono text-sm font-semibold tracking-wider text-[#0369A1] uppercase">
            04 / Financial Architecture
          </span>
          <h2 className="mt-2 text-4xl font-bold tracking-[-0.02em] text-[#020617] sm:text-5xl">
            ₹40 Crore Capital &amp; Milestone Plan
          </h2>
          <p className="mt-4 text-lg text-[#475569]">
            Component-wise investment distribution and deliverable-linked payment progression.
          </p>
        </div>

        {/* Two Apple-Style Graphs Side-by-Side */}
        <div className="mt-12 grid gap-6 lg:grid-cols-12">
          {/* Graph 1: Segmented Donut Ring */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="rounded-3xl border border-[#E2E8F0] bg-white p-6 shadow-2xs sm:p-8 lg:col-span-6"
          >
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-xl font-bold tracking-tight text-[#020617]">
                  Budget Allocation
                </h3>
                <p className="mt-0.5 text-sm text-[#475569]">
                  Hover any segment to inspect component share
                </p>
              </div>
              <span className="rounded-full border border-[#E2E8F0] bg-[#F8FAFC] px-3.5 py-1 font-mono text-xs font-bold text-[#0369A1]">
                11 Components
              </span>
            </div>

            <div className="mt-6 flex flex-col items-center gap-6 sm:flex-row">
              <div className="relative flex h-52 w-52 shrink-0 items-center justify-center">
                <svg viewBox="0 0 220 220" className="h-full w-full -rotate-90">
                  <circle
                    cx="110"
                    cy="110"
                    r={radius}
                    fill="none"
                    stroke="#E8ECF1"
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

                <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center px-4 text-center">
                  <span className="font-mono text-xs font-semibold text-[#475569] uppercase">
                    {activeBudget
                      ? `${((activeBudget.budgetCr / 40) * 100).toFixed(1)}% Share`
                      : 'Total Value'}
                  </span>
                  <span className="mt-0.5 font-mono text-2xl font-bold tracking-tight text-[#020617]">
                    {activeBudget ? activeBudget.display : '₹40.00 Cr'}
                  </span>
                  <span className="mt-1 line-clamp-2 max-w-[120px] text-[11px] leading-tight font-medium text-[#475569]">
                    {activeBudget ? activeBudget.component : 'All 11 Categories'}
                  </span>
                </div>
              </div>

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
                          ? 'bg-[#F8FAFC] ring-1 ring-[#0369A1]/40'
                          : 'hover:bg-[#F8FAFC]'
                      }`}
                    >
                      <div className="flex min-w-0 items-center gap-2.5">
                        <span
                          className="h-2.5 w-2.5 shrink-0 rounded-full"
                          style={{ backgroundColor: RING_COLORS[idx % RING_COLORS.length] }}
                        />
                        <span className="truncate text-xs font-medium text-[#334155] sm:text-sm">
                          {item.component}
                        </span>
                      </div>
                      <span className="ml-3 shrink-0 font-mono text-xs font-bold text-[#020617] sm:text-sm">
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
            className="flex flex-col justify-between rounded-3xl border border-[#E2E8F0] bg-white p-6 shadow-2xs sm:p-8 lg:col-span-6"
          >
            <div>
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-xl font-bold tracking-tight text-[#020617]">
                    Payment Milestones
                  </h3>
                  <p className="mt-0.5 text-sm text-[#475569]">
                    Cumulative release across 7 verified deliverables
                  </p>
                </div>
                <span className="rounded-full border border-[#E2E8F0] bg-[#F8FAFC] px-3.5 py-1 font-mono text-xs font-bold text-[#0369A1]">
                  100% / ₹40 Cr
                </span>
              </div>

              <div className="mt-5 flex items-center justify-between rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] px-5 py-3.5">
                <div>
                  <div className="font-mono text-xs font-semibold text-[#0369A1] uppercase">
                    Milestone 0{hoveredMilestoneIdx + 1} • {activeMilestone.percentage}% Tranche
                  </div>
                  <div className="mt-0.5 text-base font-bold text-[#020617]">
                    {activeMilestone.milestone}
                  </div>
                </div>
                <div className="text-right">
                  <div className="font-mono text-xl font-bold text-[#0F172A]">
                    {activeMilestone.amount}
                  </div>
                  <div className="font-mono text-xs text-[#475569]">
                    {activeMilestone.cumulativePct}% Cumulative
                  </div>
                </div>
              </div>

              <div className="mt-5 rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-4">
                <svg viewBox={`0 0 ${chartW} ${chartH}`} className="w-full overflow-visible">
                  <defs>
                    <linearGradient id="milestoneAreaGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#0369A1" stopOpacity="0.24" />
                      <stop offset="100%" stopColor="#0369A1" stopOpacity="0.01" />
                    </linearGradient>
                  </defs>

                  {[0, 25, 50, 75, 100].map((pct) => {
                    const y = padY + usableH - (pct / 100) * usableH;
                    return (
                      <g key={pct}>
                        <line
                          x1={padX}
                          y1={y}
                          x2={chartW - padX}
                          y2={y}
                          stroke="#E2E8F0"
                          strokeDasharray="4 4"
                        />
                        <text
                          x={padX - 6}
                          y={y + 4}
                          textAnchor="end"
                          className="fill-[#64748B] font-mono text-[10px]"
                        >
                          {pct}%
                        </text>
                      </g>
                    );
                  })}

                  <motion.path
                    d={areaPath}
                    fill="url(#milestoneAreaGrad)"
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                  />

                  <motion.path
                    d={linePath}
                    fill="none"
                    stroke="#0369A1"
                    strokeWidth="3"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    initial={{ pathLength: 0 }}
                    whileInView={{ pathLength: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
                  />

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
                          fill={isSelected ? '#0F172A' : '#FFFFFF'}
                          stroke={isSelected ? '#FFFFFF' : '#0369A1'}
                          strokeWidth="3"
                        />
                        <text
                          x={pt.x}
                          y={chartH - 4}
                          textAnchor="middle"
                          className={`font-mono text-[11px] font-semibold ${
                            isSelected ? 'fill-[#0369A1]' : 'fill-[#64748B]'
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

            <div className="mt-4 flex flex-wrap gap-2">
              {CUMULATIVE_MILESTONES.map((m, idx) => (
                <button
                  key={m.milestone}
                  type="button"
                  onClick={() => setHoveredMilestoneIdx(idx)}
                  className={`rounded-full px-3.5 py-1.5 font-mono text-xs font-semibold transition-all ${
                    hoveredMilestoneIdx === idx
                      ? 'bg-[#0F172A] text-white'
                      : 'border border-[#E2E8F0] bg-[#F8FAFC] text-[#334155] hover:border-[#0369A1]'
                  }`}
                >
                  M{idx + 1}: {m.amount}
                </button>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Clean Bottom Bento Row */}
        <div className="mt-6 grid gap-6 lg:grid-cols-12">
          <div className="rounded-3xl border border-[#E2E8F0] bg-white p-6 sm:p-8 lg:col-span-7">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h3 className="text-xl font-bold text-[#020617]">Proposed Human Resources</h3>
                <p className="text-sm text-[#475569]">
                  40–55 dedicated engineering &amp; delivery specialists
                </p>
              </div>
              <span className="rounded-full border border-[#E2E8F0] bg-[#F8FAFC] px-4 py-1.5 font-mono text-xs font-bold text-[#0369A1]">
                47 Core Roles
              </span>
            </div>

            <div className="mt-5 flex h-3.5 w-full overflow-hidden rounded-full bg-[#E8ECF1] p-0.5">
              <div
                className="h-full rounded-l-full bg-[#0F172A]"
                style={{ width: '34%' }}
                title="Software & Architects (16)"
              />
              <div
                className="mx-0.5 h-full bg-[#0369A1]"
                style={{ width: '21%' }}
                title="AI/ML & Cloud (10)"
              />
              <div
                className="mr-0.5 h-full bg-[#0284C7]"
                style={{ width: '19%' }}
                title="QA & Cybersecurity (9)"
              />
              <div
                className="h-full rounded-r-full bg-[#64748B]"
                style={{ width: '26%' }}
                title="PM, BA, UI/UX & Support (12)"
              />
            </div>

            <div className="mt-5 flex flex-wrap gap-2">
              {TEAM_ROLES.map((t) => (
                <div
                  key={t.role}
                  className="inline-flex items-center gap-2 rounded-full border border-[#E2E8F0] bg-[#F8FAFC] px-3.5 py-1.5 text-sm font-medium text-[#0F172A]"
                >
                  <span>{t.role}</span>
                  <span className="font-mono text-xs font-bold text-[#0369A1]">{t.count}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-3xl border border-[#E2E8F0] bg-white p-6 sm:p-8 lg:col-span-5">
            <div className="flex items-center justify-between">
              <h3 className="text-xl font-bold text-[#020617]">Post-Implementation Support</h3>
              <span className="rounded-full border border-[#E2E8F0] bg-[#F8FAFC] px-3.5 py-1 font-mono text-xs font-bold text-[#0369A1]">
                12 Months
              </span>
            </div>
            <p className="mt-2 text-sm text-[#475569]">
              Comprehensive warranty and production operations following US launch.
            </p>
            <ul className="mt-5 space-y-3">
              {SUPPORT_SERVICES.map((service) => (
                <li
                  key={service}
                  className="flex items-start gap-3 text-sm font-medium text-[#0F172A] sm:text-base"
                >
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#0369A1]" />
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
