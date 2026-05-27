'use client'

import { useState } from 'react';

function MicIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="9" y="2" width="6" height="12" rx="3" />
      <path d="M5 10a7 7 0 0014 0" />
      <line x1="12" y1="19" x2="12" y2="22" />
      <line x1="8" y1="22" x2="16" y2="22" />
    </svg>
  );
}

export default function VoiceWidget() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div style={{ position: 'fixed', bottom: 88, right: 24, zIndex: 1000 }}>
      {isOpen && (
        <div
          style={{
            position: 'absolute',
            bottom: 64,
            right: 0,
            width: 380,
            height: 600,
            background: '#fff',
            borderRadius: 20,
            boxShadow: '0 8px 48px rgba(15,27,45,0.18)',
            border: '1px solid #DDE5EE',
            overflow: 'hidden',
            display: 'flex',
            flexDirection: 'column',
          }}
        >
          <div style={{ width: '100%', background: '#1A3A5C', padding: '14px 16px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexShrink: 0 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <div style={{ width: 8, height: 8, borderRadius: '50%', background: '#0EA5A0' }} />
              <span style={{ color: '#fff', fontWeight: 600, fontSize: 14 }}>Loviz</span>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'rgba(255,255,255,0.6)', fontSize: 20, lineHeight: 1, padding: '2px 4px' }}
            >
              ×
            </button>
          </div>
          <iframe
            src="https://ai.studio/apps/7b054f49-0fa4-4be7-81b2-7be08dee4136"
            style={{ flex: 1, border: 'none', width: '100%' }}
            allow="microphone; camera"
            title="Loviz hääl"
          />
        </div>
      )}

      <button
        onClick={() => setIsOpen(o => !o)}
        title="Räägi Loviziga"
        style={{
          width: 52,
          height: 52,
          borderRadius: '50%',
          background: isOpen ? '#1A3A5C' : '#0EA5A0',
          border: 'none',
          cursor: 'pointer',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          boxShadow: `0 4px 20px rgba(14,165,160,${isOpen ? 0.2 : 0.4})`,
          transition: 'background 0.2s, transform 0.15s',
        }}
        onMouseEnter={e => { (e.currentTarget as HTMLElement).style.transform = 'scale(1.08)' }}
        onMouseLeave={e => { (e.currentTarget as HTMLElement).style.transform = 'scale(1)' }}
        aria-label="Hääl - räägi Loviziga"
      >
        {isOpen ? (
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.5" strokeLinecap="round">
            <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
          </svg>
        ) : (
          <MicIcon />
        )}
      </button>
    </div>
  );
}
