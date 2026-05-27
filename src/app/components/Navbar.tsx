'use client'

import { useState, useRef, useEffect } from 'react'

const navLinks = [
  { label: 'How it works', href: '#how-it-works' },
  { label: 'Pricing', href: '/pricing' },
  { label: 'Support', href: '#support' },
  { label: 'Blog', href: '/blog' },
]

const featuresDropdown = [
  {
    label: 'For companies',
    description: 'Automate purchase invoice processing for your finance team',
    href: '#companies',
  },
  {
    label: 'For accountants',
    description: 'Manage multiple clients from a single console',
    href: '#accountants',
  },
]

function Logo() {
  return (
    <a href="/" style={{ display: 'flex', alignItems: 'center', gap: '10px', textDecoration: 'none' }}>
      <img src="/vizlo-mark-dark.svg" alt="Vizlo" width={28} height={28} />
      <span style={{ fontWeight: 700, fontSize: '1.15rem', letterSpacing: '-0.03em', color: '#1A3A5C' }}>vizlo</span>
    </a>
  )
}

export default function Navbar() {
  const [featuresOpen, setFeaturesOpen] = useState(false)
  const dropdownRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setFeaturesOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClick)
    return () => document.removeEventListener('mousedown', handleClick)
  }, [])

  return (
    <nav
      className="sticky top-0 z-50"
      style={{
        backgroundColor: 'rgba(250,249,248,0.92)',
        borderBottom: '1px solid #DDE5EE',
        backdropFilter: 'blur(8px)',
      }}
    >
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        <div className="flex items-center gap-8">
          <Logo />

          <div className="hidden md:flex items-center gap-1">
            {/* Features dropdown */}
            <div ref={dropdownRef} className="relative">
              <button
                onClick={() => setFeaturesOpen((o) => !o)}
                className="flex items-center gap-1 px-3 py-2 rounded-lg text-sm font-medium transition-colors hover:bg-black/5"
                style={{ color: featuresOpen ? '#1A3A5C' : '#8BA0B5' }}
              >
                Features
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 14 14"
                  fill="none"
                  style={{ transform: featuresOpen ? 'rotate(180deg)' : 'rotate(0deg)', transition: 'transform 150ms' }}
                >
                  <path d="M3 5l4 4 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>

              {featuresOpen && (
                <div
                  className="absolute top-full left-0 mt-2 rounded-xl py-3 z-50 flex gap-2"
                  style={{ backgroundColor: '#fff', border: '1px solid #DDE5EE', boxShadow: '0 10px 15px rgba(0,0,0,0.08)', minWidth: '480px', padding: '12px' }}
                >
                  {featuresDropdown.map((item) => (
                    <a
                      key={item.label}
                      href={item.href}
                      onClick={() => setFeaturesOpen(false)}
                      className="flex-1 rounded-lg px-4 py-3 transition-colors hover:bg-gray-50"
                      style={{ textDecoration: 'none' }}
                    >
                      <div className="text-sm font-semibold" style={{ color: '#1E2D3D' }}>
                        {item.label}
                      </div>
                      <div className="text-xs mt-1 leading-relaxed" style={{ color: '#8BA0B5' }}>
                        {item.description}
                      </div>
                    </a>
                  ))}
                </div>
              )}
            </div>

            {/* Regular links */}
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="px-3 py-2 rounded-lg text-sm font-medium transition-colors hover:bg-black/5"
                style={{ color: '#8BA0B5', textDecoration: 'none' }}
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>

        <div className="flex items-center gap-2">
          <a
            href="#"
            className="px-4 py-2 rounded-lg text-sm font-semibold transition-colors hover:bg-black/5"
            style={{ color: '#1A3A5C', textDecoration: 'none' }}
          >
            Sign in
          </a>
          <a
            href="https://vizlo-web-4oxyzedmsq-ew.a.run.app/signup"
            className="px-4 py-2 rounded-lg text-sm font-semibold transition-opacity hover:opacity-85"
            style={{ backgroundColor: '#0EA5A0', color: '#fff', textDecoration: 'none' }}
          >
            Sign up
          </a>
        </div>
      </div>
    </nav>
  )
}
