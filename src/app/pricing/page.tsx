import Navbar from '../components/Navbar'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Pricing — Vizlo',
  description: 'Simple plans for every team. Start free, upgrade as you grow.',
}

function CheckIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="13 4 6.5 11 3 7.5" />
    </svg>
  )
}

function DashIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
      <line x1="4" y1="8" x2="12" y2="8" />
    </svg>
  )
}

const plans = [
  {
    name: 'Focus',
    tagline: 'Essential tools to get started',
    price: null,
    color: '#8BA0B5',
    accentBg: '#EDF2F7',
    highlighted: false,
    cta: 'Start free trial',
    ctaHref: 'https://vizlo-web-4oxyzedmsq-ew.a.run.app/signup',
    features: [
      'File upload (PDF, XML, JPEG, ZIP)',
      'Email invoice capture',
      'E-invoicing network import',
      'AI Capture with manual verification',
      'Duplicate detection',
      'Manual coding & supplier rules',
      'Auto categorisation',
      'Create & send sales invoices',
      'Bank integration & payment initiation',
      'ERP integration (manual export)',
      'Invoice & document dashboard',
      'Mobile expense capture',
    ],
  },
  {
    name: 'Growth',
    tagline: 'Automate and grow',
    price: null,
    color: '#0EA5A0',
    accentBg: '#E0F6F5',
    highlighted: true,
    cta: 'Start free trial',
    ctaHref: 'https://vizlo-web-4oxyzedmsq-ew.a.run.app/signup',
    features: [
      'Everything in Focus',
      'AI Capture PLUS (auto-verification)',
      'Line item extraction',
      'Smart summary',
      'Simple approval workflow',
      'Auto-approval rules',
      'Auto export to ERP',
      'Recurring invoices',
      'PEPPOL network',
      'Fully automatic ERP sync',
      'Payment gateways & status sync',
      'Mobile expense reporting',
    ],
  },
  {
    name: 'Flow',
    tagline: 'Full power for accounting firms',
    price: null,
    color: '#D9A441',
    accentBg: '#FDF8EE',
    highlighted: false,
    cta: 'Start free trial',
    ctaHref: 'https://vizlo-web-4oxyzedmsq-ew.a.run.app/signup',
    features: [
      'Everything in Growth',
      'Verified Data Digitisation',
      'Full multi-ring approval workflow',
      'Accounting Office Console',
      'Multi-client management',
      'Accountant assignment',
      'Integrated client communication',
      'Import sales invoices (API/PDF)',
      'API & Webhooks',
      'Third-party app integrations',
      'E-commerce platforms (Shopify, Amazon)',
    ],
  },
]

const comparisonSections = [
  {
    title: 'Data Extraction',
    rows: [
      { feature: 'AI Capture (manual verification)', focus: true, growth: true, flow: true },
      { feature: 'Duplicate detection', focus: true, growth: true, flow: true },
      { feature: 'AI Capture PLUS (auto-verification)', focus: false, growth: true, flow: true },
      { feature: 'Line item extraction', focus: false, growth: true, flow: true },
      { feature: 'Smart summary', focus: false, growth: true, flow: true },
      { feature: 'Verified Data Digitisation', focus: false, growth: false, flow: true },
    ],
  },
  {
    title: 'Document Processing',
    rows: [
      { feature: 'Manual coding & supplier rules', focus: true, growth: true, flow: true },
      { feature: 'Auto categorisation', focus: true, growth: true, flow: true },
      { feature: 'Simple approval workflow', focus: false, growth: true, flow: true },
      { feature: 'Auto-approval rules', focus: false, growth: true, flow: true },
      { feature: 'Auto export to ERP', focus: false, growth: true, flow: true },
      { feature: 'Full multi-ring approval workflow', focus: false, growth: false, flow: true },
    ],
  },
  {
    title: 'Integrations',
    rows: [
      { feature: 'ERP integration (manual export)', focus: true, growth: true, flow: true },
      { feature: 'Fully automatic ERP sync', focus: false, growth: true, flow: true },
      { feature: 'E-invoicing local networks', focus: true, growth: true, flow: true },
      { feature: 'PEPPOL network', focus: false, growth: true, flow: true },
      { feature: 'Payment gateways', focus: false, growth: true, flow: true },
      { feature: 'API & Webhooks', focus: false, growth: false, flow: true },
      { feature: 'E-commerce platforms', focus: false, growth: false, flow: true },
    ],
  },
  {
    title: 'Sales & Reconciliation',
    rows: [
      { feature: 'Create & send sales invoices', focus: true, growth: true, flow: true },
      { feature: 'Recurring invoices', focus: false, growth: true, flow: true },
      { feature: 'Import sales invoices (API/PDF)', focus: false, growth: false, flow: true },
      { feature: 'Bank integration & matching', focus: true, growth: true, flow: true },
      { feature: 'Payment initiation', focus: true, growth: true, flow: true },
    ],
  },
  {
    title: 'Practice Management',
    rows: [
      { feature: 'Invoice & document dashboard', focus: true, growth: true, flow: true },
      { feature: 'Accounting Office Console', focus: false, growth: false, flow: true },
      { feature: 'Multi-client management', focus: false, growth: false, flow: true },
      { feature: 'Mobile expense capture', focus: true, growth: true, flow: true },
      { feature: 'Mobile expense reporting', focus: false, growth: true, flow: true },
    ],
  },
]

export default function PricingPage() {
  return (
    <div style={{ fontFamily: 'var(--font-inter, Inter, system-ui, sans-serif)', backgroundColor: '#F7F9FC', color: '#1E2D3D' }}>
      <Navbar />

      {/* HERO */}
      <section className="py-20 px-6 text-center">
        <div className="max-w-2xl mx-auto">
          <h1 className="text-4xl font-bold mb-4" style={{ color: '#1A3A5C', letterSpacing: '-0.03em' }}>
            Plans for every team
          </h1>
          <p className="text-base" style={{ color: '#8BA0B5' }}>
            14-day free trial on any plan. No credit card required. Pricing coming soon.
          </p>
        </div>
      </section>

      {/* PLAN CARDS */}
      <section className="px-6 pb-20">
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className="rounded-2xl p-6 flex flex-col"
              style={{
                backgroundColor: plan.highlighted ? '#1A3A5C' : '#fff',
                border: plan.highlighted ? 'none' : '1px solid #DDE5EE',
                boxShadow: plan.highlighted ? '0 20px 40px rgba(15,27,45,0.14)' : 'none',
              }}
            >
              {/* Plan header */}
              <div className="mb-6">
                <h2
                  className="text-3xl font-bold mb-2"
                  style={{ color: plan.highlighted ? '#fff' : plan.color, letterSpacing: '-0.02em' }}
                >
                  {plan.name}
                </h2>
                <p
                  className="text-sm"
                  style={{ color: plan.highlighted ? 'rgba(255,255,255,0.7)' : '#8BA0B5' }}
                >
                  {plan.tagline}
                </p>
              </div>

              {/* Price */}
              <div className="mb-6 pb-6" style={{ borderBottom: `1px solid ${plan.highlighted ? 'rgba(255,255,255,0.12)' : '#DDE5EE'}` }}>
                <span
                  className="text-sm font-medium"
                  style={{ color: plan.highlighted ? 'rgba(255,255,255,0.5)' : '#8BA0B5' }}
                >
                  Pricing coming soon
                </span>
              </div>

              {/* Features */}
              <ul className="space-y-3 flex-1 mb-8">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-2.5 text-sm">
                    <span
                      className="mt-0.5 shrink-0"
                      style={{ color: plan.highlighted ? '#12BFB9' : plan.color }}
                    >
                      <CheckIcon />
                    </span>
                    <span style={{ color: plan.highlighted ? 'rgba(255,255,255,0.85)' : '#1E2D3D' }}>
                      {feature}
                    </span>
                  </li>
                ))}
              </ul>

              {/* CTA */}
              <a
                href={plan.ctaHref}
                className="block text-center py-2.5 rounded-lg text-sm font-semibold transition-opacity hover:opacity-85"
                style={{
                  backgroundColor: plan.cta === 'Start free trial' ? '#0EA5A0' : plan.accentBg,
                  color: plan.cta === 'Start free trial' ? '#fff' : plan.color,
                  textDecoration: 'none',
                }}
              >
                {plan.cta}
              </a>
            </div>
          ))}
        </div>
      </section>

      {/* COMPARISON TABLE */}
      <section style={{ backgroundColor: '#fff', borderTop: '1px solid #DDE5EE', borderBottom: '1px solid #DDE5EE' }} className="py-20 px-6">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-2xl font-bold mb-12 text-center" style={{ color: '#1A3A5C', letterSpacing: '-0.02em' }}>
            Full feature comparison
          </h2>

          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr style={{ borderBottom: '2px solid #DDE5EE' }}>
                  <th className="text-left py-3 pr-6 font-medium" style={{ color: '#8BA0B5', width: '45%' }}>Feature</th>
                  {['Focus', 'Growth', 'Flow'].map((name, i) => (
                    <th key={name} className="py-3 px-4 font-semibold" style={{ color: ['#8BA0B5', '#0EA5A0', '#D9A441'][i], textAlign: 'center' }}>
                      {name}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {comparisonSections.map((section) => (
                  <>
                    <tr key={section.title}>
                      <td
                        colSpan={4}
                        className="pt-8 pb-2 text-xs font-semibold uppercase tracking-widest"
                        style={{ color: '#8BA0B5' }}
                      >
                        {section.title}
                      </td>
                    </tr>
                    {section.rows.map((row) => (
                      <tr
                        key={row.feature}
                        style={{ borderBottom: '1px solid #F3F4F6' }}
                        className="hover:bg-gray-50 transition-colors"
                      >
                        <td className="py-3 pr-6" style={{ color: '#1E2D3D' }}>{row.feature}</td>
                        {[row.focus, row.growth, row.flow].map((has, i) => (
                          <td key={i} className="py-3 px-4">
                            <div className="flex justify-center">
                              <span style={{ color: has ? ['#8BA0B5', '#0EA5A0', '#D9A441'][i] : '#D1D5DB' }}>
                                {has ? <CheckIcon /> : <DashIcon />}
                              </span>
                            </div>
                          </td>
                        ))}
                      </tr>
                    ))}
                  </>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 px-6">
        <div className="max-w-2xl mx-auto">
          <h2 className="text-2xl font-bold mb-10 text-center" style={{ color: '#1A3A5C', letterSpacing: '-0.02em' }}>
            Common questions
          </h2>
          <div className="space-y-6">
            {[
              {
                q: 'Do I need a credit card to start a trial?',
                a: 'No. All three plans include a 14-day free trial with no credit card required. You can explore the full feature set of any plan before committing.',
              },
              {
                q: 'Can I switch plans later?',
                a: 'Yes. Upgrades take effect immediately. Downgrades take effect at the start of the next billing period, and any data created on higher-tier features stays visible in read-only mode.',
              },
              {
                q: 'Which ERP systems does Vizlo connect to?',
                a: 'Vizlo connects to Merit Aktiva, Directo, Fortnox, Visma eAccounting, Xero, QuickBooks Online, and Procountor. Fully automatic sync is available on Growth and Flow plans.',
              },
              {
                q: 'What is Verified Data Digitisation?',
                a: 'VDD is a Flow-plan feature where trained Fitek operators manually verify extracted invoice data when AI confidence is low — guaranteeing accuracy without any effort on your end.',
              },
              {
                q: 'What is the Accounting Office Console?',
                a: 'The Console is a dedicated workspace for accounting firms on the Flow plan. It lets you manage multiple client companies, assign accountants, and communicate with clients — all from a single view.',
              },
            ].map(({ q, a }) => (
              <div key={q} className="rounded-xl p-6" style={{ backgroundColor: '#fff', border: '1px solid #DDE5EE' }}>
                <p className="text-sm font-semibold mb-2" style={{ color: '#1E2D3D' }}>{q}</p>
                <p className="text-sm leading-relaxed" style={{ color: '#8BA0B5' }}>{a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={{ backgroundColor: '#1A3A5C' }} className="py-20 px-6 text-center text-white">
        <div className="max-w-xl mx-auto">
          <h2 className="text-2xl font-bold mb-3" style={{ letterSpacing: '-0.02em' }}>Start your free trial</h2>
          <p className="text-sm mb-8" style={{ color: 'rgba(255,255,255,0.65)' }}>
            14 days, all features, no credit card. Pick a plan and get started in minutes.
          </p>
          <a
            href="https://vizlo-web-4oxyzedmsq-ew.a.run.app/signup"
            className="inline-block px-6 py-3 rounded-lg text-sm font-semibold transition-opacity hover:opacity-85"
            style={{ backgroundColor: '#0EA5A0', color: '#fff', textDecoration: 'none' }}
          >
            Start free trial
          </a>
        </div>
      </section>

      {/* FOOTER */}
      <footer style={{ backgroundColor: '#F7F9FC', borderTop: '1px solid #DDE5EE' }} className="py-8 px-6">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <a href="/" style={{ display: 'flex', alignItems: 'center', gap: '10px', textDecoration: 'none' }}>
            <img src="/vizlo-mark-dark.svg" alt="Vizlo" width={28} height={28} />
            <span style={{ fontWeight: 700, fontSize: '1.15rem', letterSpacing: '-0.03em', color: '#1A3A5C' }}>vizlo</span>
          </a>
          <p className="text-sm" style={{ color: '#8BA0B5' }}>© 2026 Vizlo. All rights reserved.</p>
        </div>
      </footer>
    </div>
  )
}
