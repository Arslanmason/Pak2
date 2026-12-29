import React from 'react';

export default function SkipToContent() {
  return (
    <a
      href="#main-content"
      className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2.5 focus:bg-pak-gold focus:text-slate-950 focus:font-mono focus:font-bold focus:text-xs focus:uppercase focus:tracking-wider focus:rounded-xl focus:shadow-2xl focus:ring-4 focus:ring-pak-gold/40 focus:outline-none transition-all duration-200"
    >
      Skip to main content (Alt + S)
    </a>
  );
}
