'use client';

import { useState } from 'react';

const APP_URL = 'https://ai.studio/apps/7b054f49-0fa4-4be7-81b2-7be08dee4136';

export default function LovizWidget() {
  const [open, setOpen] = useState(false);

  return (
    <>
      {/* Floating button */}
      <button
        onClick={() => setOpen(true)}
        aria-label="Räägi Loviziga"
        className="fixed bottom-6 right-6 z-50 flex items-center gap-2.5 rounded-full bg-[#0EA5A0] px-4 py-3 text-white shadow-lg shadow-[#0EA5A0]/40 transition-all hover:scale-105 hover:shadow-xl hover:shadow-[#0EA5A0]/50 active:scale-95"
        style={{ display: open ? 'none' : 'flex' }}
      >
        {/* Mic icon */}
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <rect x="9" y="2" width="6" height="12" rx="3" />
          <path d="M5 10a7 7 0 0014 0" />
          <line x1="12" y1="19" x2="12" y2="22" />
          <line x1="8" y1="22" x2="16" y2="22" />
        </svg>
        <span className="text-sm font-semibold">Räägi Loviziga</span>
      </button>

      {/* Popup card */}
      {open && (
        <div className="fixed bottom-6 right-6 z-50 flex flex-col rounded-2xl bg-white shadow-2xl shadow-slate-900/20 border border-slate-200 overflow-hidden"
          style={{ width: 360, height: 580 }}>

          {/* Header */}
          <div className="flex items-center justify-between bg-[#1A3A5C] px-4 py-3">
            <div className="flex items-center gap-2.5">
              <span className="h-2 w-2 rounded-full bg-[#0EA5A0] animate-pulse" />
              <span className="text-sm font-semibold text-white">Loviz</span>
              <span className="text-xs text-slate-400">· Vizlo assistent</span>
            </div>
            <button
              onClick={() => setOpen(false)}
              className="rounded p-1 text-slate-400 hover:text-white transition-colors"
              aria-label="Sulge"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            </button>
          </div>

          {/* iframe */}
          <iframe
            src={APP_URL}
            allow="microphone"
            className="flex-1 w-full border-0"
            title="Loviz – Vizlo häälassistent"
          />
        </div>
      )}
    </>
  );
}
