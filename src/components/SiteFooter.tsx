'use client';

import { ArrowUp } from 'lucide-react';

export function SiteFooter() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="site-footer" aria-label="Site footer">
      <div className="site-footer-inner">
        <div className="site-footer-brand">
          <span className="site-footer-wordmark">ANKIT RAJ</span>
          <span className="site-footer-copy">
            © {new Date().getFullYear()} Ankit Raj. Crafted with intent.
          </span>
        </div>

        <button
          type="button"
          onClick={scrollToTop}
          className="site-footer-top-btn"
          aria-label="Back to top"
        >
          <span>Back to top</span>
          <ArrowUp size={14} strokeWidth={1.6} aria-hidden="true" />
        </button>
      </div>
    </footer>
  );
}
