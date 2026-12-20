'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Menu, X } from 'lucide-react';

const NAV_LINKS = [
  { index: '01', label: 'The Story', href: '/' },
  { index: '02', label: 'Lazy Codes — Developer', href: '/developer' },
  { index: '03', label: 'In Pixels — Photography', href: '/photography' },
  { index: '04', label: 'About Me', href: '/about' },
  { index: '05', label: 'Selected Projects', href: '/projects' },
  { index: '06', label: 'Connect With Me', href: '/connect' },
];

export function SiteHeader() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <header className="site-header">
        <Link href="/" className="wordmark">
          ANKIT
        </Link>

        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-expanded={open}
          aria-label="Open navigation menu"
          className="menu-hamburger"
        >
          <span className="menu-hamburger-line line-1" aria-hidden="true" />
          <span className="menu-hamburger-line line-2" aria-hidden="true" />
          <span className="menu-hamburger-line line-3" aria-hidden="true" />
        </button>
      </header>

      {open && (
        <div className="nav-drawer" role="dialog" aria-modal="true" aria-label="Site navigation">
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <span style={{ fontSize: '0.75rem', letterSpacing: '0.22em', textTransform: 'uppercase', opacity: 0.6 }}>
              Navigation
            </span>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="menu-pill"
              style={{ backgroundColor: 'transparent', color: '#F4F1EA', borderColor: 'rgba(244,241,234,0.25)' }}
            >
              <span>Close</span>
              <X size={14} />
            </button>
          </div>

          <nav className="nav-drawer-links">
            {NAV_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="nav-drawer-link"
              >
                <span style={{ fontFamily: 'var(--font-sans)', fontSize: '0.75rem', letterSpacing: '0.2em', color: '#C86D3B' }}>
                  {item.index}
                </span>
                <span>{item.label}</span>
              </Link>
            ))}
          </nav>

          <div style={{ display: 'flex', justifyContent: 'space-between', borderTop: '1px solid rgba(244,241,234,0.15)', paddingTop: '1rem', fontSize: '0.75rem', opacity: 0.55 }}>
            <span>ONE MIND. MANY WAYS TO CREATE.</span>
            <span>ANKIT © 2026</span>
          </div>
        </div>
      )}
    </>
  );
}
