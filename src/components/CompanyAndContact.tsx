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
        className="relative border-b border-[#E2E8F0] bg-white py-20 text-[#020617] lg:py-28"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="max-w-2xl">
            <span className="font-mono text-sm font-semibold tracking-wider text-[#0369A1] uppercase">
              05 / Corporate Governance
            </span>
            <h2 className="mt-2 text-4xl font-bold tracking-[-0.02em] text-[#020617] sm:text-5xl">
              Leadership &amp; Engineering Presence
            </h2>
            <p className="mt-4 text-lg text-[#475569]">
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
              className="flex flex-col justify-between overflow-hidden rounded-3xl border border-[#E2E8F0] bg-[#F8FAFC] lg:col-span-6"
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

                <div className="grid gap-5 border-t border-[#E2E8F0] p-6 sm:grid-cols-2 sm:p-7">
                  <div>
                    <div className="font-mono text-xs font-semibold text-[#475569] uppercase">
                      Company Name
                    </div>
                    <div className="mt-1 text-base font-bold text-[#020617]">
                      {COMPANY_INFO.name}
                    </div>
                  </div>
                  <div>
                    <div className="font-mono text-xs font-semibold text-[#475569] uppercase">
                      Company Type
                    </div>
                    <div className="mt-1 text-base font-bold text-[#020617]">
                      {COMPANY_INFO.type}
                    </div>
                  </div>
                  <div>
                    <div className="font-mono text-xs font-semibold text-[#475569] uppercase">
                      Authorised Capital
                    </div>
                    <div className="mt-1 font-mono text-base font-bold text-[#0369A1]">
                      {COMPANY_INFO.authorisedCapital}
                    </div>
                  </div>
                  <div>
                    <div className="font-mono text-xs font-semibold text-[#475569] uppercase">
                      Proposed Paid-up Capital
                    </div>
                    <div className="mt-1 font-mono text-base font-bold text-[#0369A1]">
                      {COMPANY_INFO.paidUpCapital}
                    </div>
                  </div>
                  <div>
                    <div className="font-mono text-xs font-semibold text-[#475569] uppercase">
                      Registered Hub
                    </div>
                    <div className="mt-1 text-base font-bold text-[#020617]">
                      {COMPANY_INFO.city}, {COMPANY_INFO.state}
                    </div>
                  </div>
                  <div>
                    <div className="font-mono text-xs font-semibold text-[#475569] uppercase">
                      Export Focus
                    </div>
                    <div className="mt-1 text-base font-bold text-[#0F172A]">
                      USA &amp; Global Markets
                    </div>
                  </div>
                </div>
              </div>

              <div className="mx-6 mb-6 flex items-start gap-3 rounded-2xl border border-[#E2E8F0] bg-white p-4 text-sm text-[#334155] sm:mx-7 sm:mb-7">
                <Building2 className="mt-0.5 h-5 w-5 shrink-0 text-[#0369A1]" />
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
              className="flex flex-col justify-between overflow-hidden rounded-3xl border border-[#E2E8F0] bg-[#F8FAFC] p-6 sm:p-7 lg:col-span-6"
            >
              <div className="grid items-center gap-6 sm:grid-cols-12">
                <div className="overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white sm:col-span-5">
                  <img
                    src="/images/leadership.jpg"
                    alt="DJ Soft Tech Executive Leadership"
                    className="aspect-[3/4] w-full object-cover object-top"
                  />
                </div>

                <div className="sm:col-span-7">
                  <span className="inline-flex items-center rounded-full bg-[#0F172A] px-3.5 py-1 font-mono text-xs font-bold tracking-wider text-white uppercase">
                    {COMPANY_INFO.name}
                  </span>
                  <h3 className="mt-3 text-2xl font-bold tracking-tight text-[#020617] sm:text-3xl">
                    Board of Directors &amp; Subscribers
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#475569] sm:text-base">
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
                    className="flex items-center justify-between gap-4 rounded-2xl border border-[#E2E8F0] bg-white px-5 py-4 transition-colors hover:border-[#0369A1]/50"
                  >
                    <div className="flex items-center gap-4">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#0F172A] font-mono text-sm font-bold text-white">
                        0{index + 1}
                      </span>
                      <div>
                        <div className="text-lg font-bold tracking-tight text-[#020617] sm:text-xl">
                          {dir.name}
                        </div>
                        <div className="mt-0.5 text-sm font-semibold text-[#0369A1]">
                          Director — {COMPANY_INFO.shortName} Private Limited
                        </div>
                      </div>
                    </div>
                    <div className="shrink-0 text-right">
                      <div className="font-mono text-base font-bold text-[#0F172A]">
                        {dir.sharePct}
                      </div>
                      <div className="font-mono text-xs font-medium text-[#475569]">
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

      {/* Contact & Proposal Request — Executive Navy Authority Card */}
      <section id="contact" className="bg-[#F8FAFC] py-20 lg:py-28">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="grid gap-10 rounded-3xl bg-[#0F172A] p-6 text-white shadow-xl shadow-slate-900/10 sm:p-10 lg:grid-cols-12">
            <div className="flex flex-col justify-between lg:col-span-5">
              <div>
                <div className="mb-6 inline-block rounded-2xl bg-white p-2.5 shadow-sm">
                  <img
                    src="/images/logo-badge.jpg"
                    alt="DJ Soft Tech Private Limited"
                    className="h-20 w-auto rounded-lg object-contain"
                  />
                </div>
                <span className="block font-mono text-sm font-semibold tracking-wider text-sky-400 uppercase">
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
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-sky-400" />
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
              <div className="rounded-2xl border border-[#E2E8F0] bg-white p-6 text-[#020617] sm:p-8">
                {submitted ? (
                  <div className="flex flex-col items-center justify-center py-12 text-center">
                    <CheckCircle2 className="h-12 w-12 text-[#0369A1]" />
                    <h3 className="mt-4 text-xl font-bold text-[#020617]">Inquiry Received</h3>
                    <p className="mt-2 max-w-sm text-base text-[#475569]">
                      Thank you for contacting DJ Soft Tech Private Limited. Our enterprise
                      solutions team will respond with the requested briefing details.
                    </p>
                    <button
                      type="button"
                      onClick={() => setSubmitted(false)}
                      className="mt-6 text-sm font-semibold text-[#0369A1] hover:underline"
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
                          className="block text-sm font-semibold text-[#0F172A]"
                        >
                          Full Name
                        </label>
                        <input
                          id="name"
                          type="text"
                          required
                          placeholder="Alex Morgan"
                          className="mt-1.5 w-full rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-4 py-3 text-base text-[#020617] placeholder:text-slate-400 outline-none transition-colors focus:border-[#0369A1] focus:bg-white"
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="email"
                          className="block text-sm font-semibold text-[#0F172A]"
                        >
                          Work Email
                        </label>
                        <input
                          id="email"
                          type="email"
                          required
                          placeholder="alex@enterprise.com"
                          className="mt-1.5 w-full rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-4 py-3 text-base text-[#020617] placeholder:text-slate-400 outline-none transition-colors focus:border-[#0369A1] focus:bg-white"
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="company"
                        className="block text-sm font-semibold text-[#0F172A]"
                      >
                        Organization / US Entity
                      </label>
                      <input
                        id="company"
                        type="text"
                        required
                        placeholder="Organization Name"
                        className="mt-1.5 w-full rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-4 py-3 text-base text-[#020617] placeholder:text-slate-400 outline-none transition-colors focus:border-[#0369A1] focus:bg-white"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="scope"
                        className="block text-sm font-semibold text-[#0F172A]"
                      >
                        Project Scope / Inquiry
                      </label>
                      <textarea
                        id="scope"
                        rows={3}
                        required
                        placeholder="ERP modernization, AI workflow automation, cloud migration..."
                        className="mt-1.5 w-full rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-4 py-3 text-base text-[#020617] placeholder:text-slate-400 outline-none transition-colors focus:border-[#0369A1] focus:bg-white"
                      />
                    </div>

                    <button
                      type="submit"
                      className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-[#0369A1] px-6 py-4 text-base font-semibold text-white shadow-sm transition-colors hover:bg-[#0F172A]"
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

      {/* Clean Light Footer */}
      <footer className="border-t border-[#E2E8F0] bg-white py-12">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-4 sm:flex-row sm:items-center sm:px-6">
          <div className="flex items-center gap-5">
            <img
              src="/images/logo-badge.jpg"
              alt="DJ Soft Tech Private Limited"
              className="h-20 w-auto rounded-lg object-contain sm:h-24"
            />
            <div>
              <div className="text-base font-bold text-[#020617] sm:text-lg">
                {COMPANY_INFO.name}
              </div>
              <div className="mt-0.5 text-sm font-semibold text-[#0369A1]">
                {COMPANY_INFO.tagline}
              </div>
            </div>
          </div>
          <div className="text-sm text-[#475569]">
            © {COMPANY_INFO.proposalYear} {COMPANY_INFO.name}. Hyderabad, Telangana, India.
          </div>
        </div>
      </footer>
    </>
  );
}
