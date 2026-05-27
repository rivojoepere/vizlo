import WaitlistForm from './components/WaitlistForm'
import Navbar from './components/Navbar'
import ChatWidget from './components/ChatWidget'
import VoiceWidget from './components/VoiceWidget'

function IconInbox() {
  return (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#1A3A5C" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="22 12 16 12 14 15 10 15 8 12 2 12" />
      <path d="M5.45 5.11L2 12v6a2 2 0 002 2h16a2 2 0 002-2v-6l-3.45-6.89A2 2 0 0016.76 4H7.24a2 2 0 00-1.79 1.11z" />
    </svg>
  )
}

function IconSparkle() {
  return (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#1A3A5C" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 2l2.4 7.4H22l-6.2 4.5 2.4 7.4L12 17l-6.2 4.3 2.4-7.4L2 9.4h7.6z" />
    </svg>
  )
}

function IconLink() {
  return (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#1A3A5C" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M10 13a5 5 0 007.54.54l3-3a5 5 0 00-7.07-7.07l-1.72 1.71" />
      <path d="M14 11a5 5 0 00-7.54-.54l-3 3a5 5 0 007.07 7.07l1.71-1.71" />
    </svg>
  )
}

function IconShield() {
  return (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#1A3A5C" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
    </svg>
  )
}

function IconCheck() {
  return (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#1A3A5C" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M22 11.08V12a10 10 0 11-5.93-9.14" />
      <polyline points="22 4 12 14.01 9 11.01" />
    </svg>
  )
}

function IconChart() {
  return (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#1A3A5C" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <line x1="18" y1="20" x2="18" y2="10" />
      <line x1="12" y1="20" x2="12" y2="4" />
      <line x1="6" y1="20" x2="6" y2="14" />
      <line x1="2" y1="20" x2="22" y2="20" />
    </svg>
  )
}

function Logo({ inverted = false }: { inverted?: boolean }) {
  return (
    <a href="/" style={{ display: 'flex', alignItems: 'center', gap: '10px', textDecoration: 'none' }}>
      <img src="/vizlo-mark-dark.svg" alt="Vizlo" width={28} height={28} />
      <span style={{ fontWeight: 700, fontSize: '1.15rem', letterSpacing: '-0.03em', color: inverted ? '#fff' : '#1A3A5C' }}>vizlo</span>
    </a>
  )
}

const features = [
  {
    icon: <IconInbox />,
    title: 'Unified Inbox',
    description:
      'Every purchase invoice in one place — whether it arrives by email, drag-and-drop, PEPPOL network, or domestic e-invoice platform. All channels, one queue.',
  },
  {
    icon: <IconSparkle />,
    title: 'AI Extraction',
    description:
      'Our AI reads every invoice and extracts supplier, amounts, due dates, and VAT with over 95% field-level accuracy. Low-confidence fields are flagged for your review.',
  },
  {
    icon: <IconLink />,
    title: 'Zero Re-keying',
    description:
      'Approved invoices are pushed directly to Merit Aktiva, Directo, Fortnox, Xero, and more. Every field transmitted. No copy-paste. No double entry.',
  },
  {
    icon: <IconShield />,
    title: 'Duplicate Detection',
    description:
      'Incoming invoices are checked against your history before you can approve them. Fraud and accidental double-payments caught automatically.',
  },
  {
    icon: <IconCheck />,
    title: 'Approval Workflows',
    description:
      'Route invoices through single or multi-ring approval chains. Approvers get notified, can approve from email, and every decision is logged in the audit trail.',
  },
  {
    icon: <IconChart />,
    title: 'Sales Dashboard',
    description:
      'Track outstanding invoices, overdue amounts, and your 30-day cash flow forecast in one view. Send payment reminders in a single click.',
  },
]

const steps = [
  {
    title: 'Invoice arrives',
    description:
      'Via your dedicated inbox address, drag-and-drop upload, PEPPOL network, or a connected e-invoice platform. All channels feed the same queue.',
  },
  {
    title: 'AI reads it',
    description:
      'Extraction runs in under 30 seconds. Every field is structured, validated, and matched to your supplier records. Exceptions are flagged for human review.',
  },
  {
    title: 'One click to approve',
    description:
      'Review, code, and approve — then the invoice is pushed straight to your accounting software. Full audit trail included.',
  },
]

const integrations = ['Merit Aktiva', 'Directo', 'Fortnox', 'Visma', 'Xero', 'QuickBooks']

const smeFeatures = [
  'Automated capture from all channels',
  'AI extraction with >95% accuracy',
  'One-click approval workflow',
  'Real-time ERP sync',
]

const accountingFeatures = [
  'Multi-client management console',
  'Per-client supplier rules & defaults',
  'Bulk coding and approval',
  'Full audit trail per document',
]

export default function Home() {
  return (
    <div style={{ fontFamily: 'var(--font-inter, Inter, system-ui, sans-serif)', backgroundColor: '#F7F9FC', color: '#1E2D3D' }}>

      <Navbar />

      {/* HERO */}
      <section style={{ backgroundColor: '#1A3A5C', color: '#fff' }} className="py-28 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <img src="/vizlo-mark-white.svg" alt="Vizlo" width={72} height={72} style={{ marginBottom: '32px', display: 'block', marginLeft: 'auto', marginRight: 'auto' }} />
          <h1
            className="text-5xl sm:text-6xl font-bold leading-tight mb-6"
            style={{ letterSpacing: '-0.03em' }}
          >
            Invoice processing,<br />on <span style={{ color: '#0EA5A0' }}>autopilot.</span>
          </h1>
          <p className="text-lg max-w-2xl mx-auto mb-10 leading-relaxed" style={{ color: 'rgba(255,255,255,0.68)' }}>
            Vizlo captures every purchase invoice — from email, PEPPOL, or drag-and-drop — extracts the data with AI, and pushes it straight to your accounting software. No re-keying. No missed invoices.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="https://vizlo-web-4oxyzedmsq-ew.a.run.app/signup"
              className="px-6 py-3 rounded-lg text-base font-semibold transition-opacity hover:opacity-90"
              style={{ backgroundColor: '#0EA5A0', color: '#fff' }}
            >
              Start free trial
            </a>
            <a
              href="#how-it-works"
              className="px-6 py-3 rounded-lg text-base font-semibold transition-colors"
              style={{ color: '#fff', border: '1px solid rgba(255,255,255,0.2)' }}
            >
              See how it works ↓
            </a>
          </div>
        </div>
      </section>

      {/* INTEGRATIONS */}
      <section style={{ backgroundColor: '#fff', borderBottom: '1px solid #DDE5EE' }} className="py-12 px-6">
        <div className="max-w-5xl mx-auto text-center">
          <p className="text-xs font-semibold uppercase tracking-widest mb-8" style={{ color: '#8BA0B5' }}>
            Connects with your accounting software
          </p>
          <div className="flex flex-wrap justify-center gap-x-10 gap-y-5 items-center">
            {integrations.map((name) => (
              <span key={name} className="text-sm font-semibold" style={{ color: '#8BA0B5' }}>
                {name}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section className="py-24 px-6">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold mb-4" style={{ color: '#1A3A5C', letterSpacing: '-0.02em' }}>
              Everything in one platform
            </h2>
            <p className="text-base max-w-xl mx-auto" style={{ color: '#8BA0B5' }}>
              The full purchase invoice lifecycle — from capture to your accounting system — without any manual work.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((f) => (
              <div
                key={f.title}
                className="p-6 rounded-xl"
                style={{ backgroundColor: '#fff', border: '1px solid #DDE5EE' }}
              >
                <div
                  className="w-14 h-14 rounded-xl flex items-center justify-center mb-5"
                  style={{ backgroundColor: '#E0F6F5' }}
                >
                  {f.icon}
                </div>
                <h3 className="text-sm font-semibold mb-2" style={{ color: '#1E2D3D' }}>
                  {f.title}
                </h3>
                <p className="text-sm leading-relaxed" style={{ color: '#8BA0B5' }}>
                  {f.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section id="how-it-works" style={{ backgroundColor: '#fff', borderTop: '1px solid #DDE5EE', borderBottom: '1px solid #DDE5EE' }} className="py-24 px-6">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold mb-4" style={{ color: '#1A3A5C', letterSpacing: '-0.02em' }}>
              How it works
            </h2>
            <p className="text-base" style={{ color: '#8BA0B5' }}>
              From inbox to accounting in three steps.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {steps.map((s, i) => (
              <div key={s.title} className="text-center">
                <div
                  className="w-10 h-10 rounded-full flex items-center justify-center mx-auto mb-5 text-sm font-bold text-white"
                  style={{ backgroundColor: '#1A3A5C' }}
                >
                  {i + 1}
                </div>
                <h3 className="text-sm font-semibold mb-2" style={{ color: '#1E2D3D' }}>
                  {s.title}
                </h3>
                <p className="text-sm leading-relaxed" style={{ color: '#8BA0B5' }}>
                  {s.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WHO IT'S FOR */}
      <section className="py-24 px-6">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold mb-4" style={{ color: '#1A3A5C', letterSpacing: '-0.02em' }}>
              Built for
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="p-8 rounded-xl" style={{ backgroundColor: '#fff', border: '1px solid #DDE5EE' }}>
              <h3 className="text-lg font-semibold mb-3" style={{ color: '#1A3A5C' }}>
                SME finance teams
              </h3>
              <p className="text-sm leading-relaxed mb-6" style={{ color: '#8BA0B5' }}>
                Reduce invoice processing time from hours to minutes. Every invoice captured automatically, extracted accurately, and pushed to your ERP without manual effort.
              </p>
              <ul className="space-y-2">
                {smeFeatures.map((item) => (
                  <li key={item} className="flex items-center gap-2 text-sm" style={{ color: '#8BA0B5' }}>
                    <span style={{ color: '#0EA5A0', fontWeight: 600 }}>✓</span> {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="p-8 rounded-xl" style={{ backgroundColor: '#fff', border: '1px solid #DDE5EE' }}>
              <h3 className="text-lg font-semibold mb-3" style={{ color: '#1A3A5C' }}>
                Accounting offices
              </h3>
              <p className="text-sm leading-relaxed mb-6" style={{ color: '#8BA0B5' }}>
                Manage multiple clients from a single console. Set up rules, monitor processing queues, and export to any supported accounting platform — all in one place.
              </p>
              <ul className="space-y-2">
                {accountingFeatures.map((item) => (
                  <li key={item} className="flex items-center gap-2 text-sm" style={{ color: '#8BA0B5' }}>
                    <span style={{ color: '#0EA5A0', fontWeight: 600 }}>✓</span> {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={{ backgroundColor: '#1A3A5C' }} className="py-24 px-6">
        <div className="max-w-2xl mx-auto text-center text-white">
          <h2 className="text-3xl font-bold mb-4" style={{ letterSpacing: '-0.02em' }}>
            Start processing invoices today
          </h2>
          <p className="text-base mb-10 leading-relaxed" style={{ color: 'rgba(255,255,255,0.65)' }}>
            14-day free trial. No credit card required. Set up in minutes.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="https://vizlo-web-4oxyzedmsq-ew.a.run.app/signup"
              className="px-6 py-3 rounded-lg text-sm font-semibold transition-opacity hover:opacity-90"
              style={{ backgroundColor: '#0EA5A0', color: '#fff', textDecoration: 'none' }}
            >
              Start free trial
            </a>
            <a
              href="/pricing"
              className="px-6 py-3 rounded-lg text-sm font-semibold transition-colors"
              style={{ color: '#fff', border: '1px solid rgba(255,255,255,0.2)', textDecoration: 'none' }}
            >
              View pricing
            </a>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer style={{ backgroundColor: '#F7F9FC', borderTop: '1px solid #DDE5EE' }} className="py-8 px-6">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <Logo />
          <p className="text-sm" style={{ color: '#8BA0B5' }}>
            © 2026 Vizlo. All rights reserved.
          </p>
        </div>
      </footer>

      <ChatWidget />
      <VoiceWidget />

    </div>
  )
}
