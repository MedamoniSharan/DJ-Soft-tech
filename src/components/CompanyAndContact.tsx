import { useState, type FormEvent } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Building2, CheckCircle2, ArrowRight } from 'lucide-react';
import { COMPANY_INFO } from '../data/companyData';

export function CompanyAndContact() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitted(true);
  }

  return (
    <>
      {/* Company & Leadership */}
      <section
        id="company"
        className="relative border-b border-white/10 bg-[#070C1B] py-20 text-white lg:py-28"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="max-w-2xl">
            <span className="font-mono text-sm font-semibold tracking-wider text-orange-400 uppercase">
              05 / Corporate Governance
            </span>
            <h2 className="mt-2 text-4xl font-bold tracking-[-0.02em] text-white sm:text-5xl">
              Leadership &amp; Engineering Presence
            </h2>
            <p className="mt-4 text-lg text-slate-300">
              Headquartered in Banjara Hills, Hyderabad, delivering international software exports
              and enterprise digital transformation to the United States.
            </p>
          </div>

          <div className="mt-12 grid items-stretch gap-6 lg:grid-cols-12">
            {/* Delivery Center & Team Workspace Photos + Corporate Particulars */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45 }}
              className="flex flex-col justify-between overflow-hidden rounded-3xl border border-white/10 bg-white/[0.04] backdrop-blur-xl lg:col-span-6"
            >
              <div>
                <div className="grid gap-1 sm:grid-cols-2">
                  <img
                    src="/images/office-hq.jpg"
                    alt="DJ Soft Tech Private Limited Hyderabad Delivery Center"
                    className="aspect-[4/3] w-full object-cover"
                  />
                  <img
                    src="/images/team-workspace.jpg"
                    alt="DJ Soft Tech engineering and collaboration floor"
                    className="aspect-[4/3] w-full object-cover"
                  />
                </div>

                <div className="grid gap-5 border-t border-white/10 p-6 sm:grid-cols-2 sm:p-7">
                  <div>
                    <div className="font-mono text-xs font-semibold text-slate-400 uppercase">
                      Company Name
                    </div>
                    <div className="mt-1 text-base font-bold text-white">
                      {COMPANY_INFO.name}
                    </div>
                  </div>
                  <div>
                    <div className="font-mono text-xs font-semibold text-slate-400 uppercase">
                      Company Type
                    </div>
                    <div className="mt-1 text-base font-bold text-white">
                      {COMPANY_INFO.type}
                    </div>
                  </div>
                  <div>
                    <div className="font-mono text-xs font-semibold text-slate-400 uppercase">
                      Authorised Capital
                    </div>
                    <div className="mt-1 font-mono text-base font-bold text-blue-300">
                      {COMPANY_INFO.authorisedCapital}
                    </div>
                  </div>
                  <div>
                    <div className="font-mono text-xs font-semibold text-slate-400 uppercase">
                      Proposed Paid-up Capital
                    </div>
                    <div className="mt-1 font-mono text-base font-bold text-blue-300">
                      {COMPANY_INFO.paidUpCapital}
                    </div>
                  </div>
                  <div>
                    <div className="font-mono text-xs font-semibold text-slate-400 uppercase">
                      Registered Hub
                    </div>
                    <div className="mt-1 text-base font-bold text-white">
                      {COMPANY_INFO.city}, {COMPANY_INFO.state}
                    </div>
                  </div>
                  <div>
                    <div className="font-mono text-xs font-semibold text-slate-400 uppercase">
                      Export Focus
                    </div>
                    <div className="mt-1 text-base font-bold text-orange-300">
                      USA &amp; Global Markets
                    </div>
                  </div>
                </div>
              </div>

              <div className="mx-6 mb-6 flex items-start gap-3 rounded-2xl border border-white/10 bg-white/[0.04] p-4 text-sm text-slate-300 sm:mx-7 sm:mb-7">
                <Building2 className="mt-0.5 h-5 w-5 shrink-0 text-blue-400" />
                <span>
                  Incorporation &amp; MCA compliance structured under Companies Act, 2013 with
                  dedicated US Master Services &amp; SLA frameworks.
                </span>
              </div>
            </motion.div>

            {/* Clean Uncropped Executive Portrait + Highlighted Directors & Company */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: 0.08 }}
              className="flex flex-col justify-between overflow-hidden rounded-3xl border border-white/10 bg-white/[0.04] p-6 backdrop-blur-xl sm:p-7 lg:col-span-6"
            >
              <div className="grid items-center gap-6 sm:grid-cols-12">
                <div className="overflow-hidden rounded-2xl border border-white/15 bg-white/5 sm:col-span-5">
                  <img
                    src="/images/leadership.jpg"
                    alt="DJ Soft Tech Executive Leadership"
                    className="aspect-[3/4] w-full object-cover object-top"
                  />
                </div>

                <div className="sm:col-span-7">
                  <span className="inline-flex items-center rounded-full bg-gradient-to-r from-blue-600 to-indigo-600 px-3.5 py-1 font-mono text-xs font-bold tracking-wider text-white uppercase">
                    {COMPANY_INFO.name}
                  </span>
                  <h3 className="mt-3 text-2xl font-bold tracking-tight text-white sm:text-3xl">
                    Board of Directors &amp; Subscribers
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-300 sm:text-base">
                    Equal governance, statutory compliance, and international software delivery
                    oversight across India and the United States.
                  </p>
                </div>
              </div>

              <div className="mt-6 space-y-3">
                {COMPANY_INFO.directors.map((dir, index) => (
                  <motion.div
                    key={dir.name}
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{
                      duration: 0.45,
                      delay: index * 0.1,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    className="flex items-center justify-between gap-4 rounded-2xl border border-white/10 bg-white/[0.04] px-5 py-4 transition-colors hover:border-blue-400/50 hover:bg-white/[0.07]"
                  >
                    <div className="flex items-center gap-4">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-600/30 font-mono text-sm font-bold text-blue-300 ring-1 ring-blue-400/40">
                        0{index + 1}
                      </span>
                      <div>
                        <div className="text-lg font-bold tracking-tight text-white sm:text-xl">
                          {dir.name}
                        </div>
                        <div className="mt-0.5 text-sm font-semibold text-orange-300">
                          Director — {COMPANY_INFO.shortName} Private Limited
                        </div>
                      </div>
                    </div>
                    <div className="shrink-0 text-right">
                      <div className="font-mono text-base font-bold text-blue-300">
                        {dir.sharePct}
                      </div>
                      <div className="font-mono text-xs font-medium text-slate-400">
                        {dir.shares} shares
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Contact & Proposal Request — Deep Midnight Glassmorphic Card */}
      <section id="contact" className="relative bg-[#050914] py-20 text-white lg:py-28">
        <div className="pointer-events-none absolute bottom-0 left-1/3 h-80 w-96 rounded-full bg-blue-600/15 blur-[130px]" />
        <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
          <div className="grid gap-10 rounded-3xl border border-white/15 bg-gradient-to-br from-white/[0.06] to-white/[0.02] p-6 backdrop-blur-xl sm:p-10 lg:grid-cols-12">
            <div className="flex flex-col justify-between lg:col-span-5">
              <div>
                <div className="mb-6 inline-block rounded-2xl bg-white/95 p-2.5 shadow-lg shadow-blue-950/50">
                  <img
                    src="/images/logo-badge.jpg"
                    alt="DJ Soft Tech Private Limited"
                    className="h-20 w-auto rounded-lg object-contain"
                  />
                </div>
                <span className="block font-mono text-sm font-semibold tracking-wider text-orange-400 uppercase">
                  06 / Engage With Us
                </span>
                <h2 className="mt-3 text-3xl font-bold tracking-[-0.02em] text-white sm:text-4xl">
                  Ready to transform your enterprise?
                </h2>
                <p className="mt-4 text-base leading-relaxed text-slate-300">
                  Request the complete ₹40 Crore technical architecture blueprint, schedule an
                  executive briefing, or discuss US-market software development requirements.
                </p>
              </div>

              <div className="mt-8 space-y-4 border-t border-white/10 pt-6">
                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-blue-400" />
                  <div>
                    <div className="text-sm font-bold text-white">
                      Registered Office (India)
                    </div>
                    <p className="mt-1 text-sm leading-relaxed text-slate-300">
                      {COMPANY_INFO.address}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="rounded-2xl border border-white/15 bg-[#070C1B]/90 p-6 text-white sm:p-8">
                {submitted ? (
                  <div className="flex flex-col items-center justify-center py-12 text-center">
                    <CheckCircle2 className="h-12 w-12 text-blue-400" />
                    <h3 className="mt-4 text-xl font-bold text-white">Inquiry Received</h3>
                    <p className="mt-2 max-w-sm text-base text-slate-300">
                      Thank you for contacting DJ Soft Tech Private Limited. Our enterprise
                      solutions team will respond with the requested briefing details.
                    </p>
                    <button
                      type="button"
                      onClick={() => setSubmitted(false)}
                      className="mt-6 text-sm font-semibold text-orange-400 hover:underline"
                    >
                      Send another inquiry
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="name"
                          className="block text-sm font-semibold text-slate-200"
                        >
                          Full Name
                        </label>
                        <input
                          id="name"
                          type="text"
                          required
                          placeholder="Alex Morgan"
                          className="mt-1.5 w-full rounded-xl border border-white/15 bg-white/[0.05] px-4 py-3 text-base text-white placeholder:text-slate-500 outline-none transition-colors focus:border-blue-500"
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="email"
                          className="block text-sm font-semibold text-slate-200"
                        >
                          Work Email
                        </label>
                        <input
                          id="email"
                          type="email"
                          required
                          placeholder="alex@enterprise.com"
                          className="mt-1.5 w-full rounded-xl border border-white/15 bg-white/[0.05] px-4 py-3 text-base text-white placeholder:text-slate-500 outline-none transition-colors focus:border-blue-500"
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="company"
                        className="block text-sm font-semibold text-slate-200"
                      >
                        Organization / US Entity
                      </label>
                      <input
                        id="company"
                        type="text"
                        required
                        placeholder="Organization Name"
                        className="mt-1.5 w-full rounded-xl border border-white/15 bg-white/[0.05] px-4 py-3 text-base text-white placeholder:text-slate-500 outline-none transition-colors focus:border-blue-500"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="scope"
                        className="block text-sm font-semibold text-slate-200"
                      >
                        Project Scope / Inquiry
                      </label>
                      <textarea
                        id="scope"
                        rows={3}
                        required
                        placeholder="ERP modernization, AI workflow automation, cloud migration..."
                        className="mt-1.5 w-full rounded-xl border border-white/15 bg-white/[0.05] px-4 py-3 text-base text-white placeholder:text-slate-500 outline-none transition-colors focus:border-blue-500"
                      />
                    </div>

                    <button
                      type="submit"
                      className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-blue-600 to-indigo-600 px-6 py-4 text-base font-semibold text-white shadow-lg shadow-blue-600/25 transition-all hover:from-blue-500 hover:to-indigo-500"
                    >
                      Submit Proposal Inquiry
                      <ArrowRight className="h-5 w-5" />
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Dark Glass Footer */}
      <footer className="border-t border-white/10 bg-[#050914] py-12">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-4 sm:flex-row sm:items-center sm:px-6">
          <div className="flex items-center gap-5">
            <div className="rounded-xl bg-white/95 p-1.5 shadow-md shadow-blue-950/40">
              <img
                src="/images/logo-badge.jpg"
                alt="DJ Soft Tech Private Limited"
                className="h-18 w-auto rounded-lg object-contain sm:h-20"
              />
            </div>
            <div>
              <div className="text-base font-bold text-white sm:text-lg">
                {COMPANY_INFO.name}
              </div>
              <div className="mt-0.5 text-sm font-semibold text-orange-400">
                {COMPANY_INFO.tagline}
              </div>
            </div>
          </div>
          <div className="text-sm text-slate-400">
            © {COMPANY_INFO.proposalYear} {COMPANY_INFO.name}. Hyderabad, Telangana, India.
          </div>
        </div>
      </footer>
    </>
  );
}
