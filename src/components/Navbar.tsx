import React, { useEffect, useState } from 'react';
import { Menu, MessageCircle, Phone, X } from 'lucide-react';
import { CAFE_IMAGES, CAFE_INFO } from '../data/cafeData';
import { SafeImage } from './SafeImage';

const NAV_LINKS = [
  { href: '#home', label: 'Home' },
  { href: '#about', label: 'About' },
  { href: '#menu', label: 'Menu' },
  { href: '#gallery', label: 'Gallery' },
  { href: '#reviews', label: 'Reviews' },
  { href: '#celebrations', label: 'Celebrations' },
  { href: '#contact', label: 'Contact' },
];

export const Navbar: React.FC = () => {
  const [drawerOpen, setDrawerOpen] = useState(false);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setDrawerOpen(false);
    };
    const onResize = () => {
      if (window.innerWidth >= 1024) setDrawerOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('resize', onResize);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('resize', onResize);
    };
  }, []);

  return (
    <header className="sticky top-0 z-40 bg-light-surface/95 backdrop-blur-sm border-b border-light-outline-variant/50">
      <div className="max-w-7xl mx-auto px-page-margin h-20 flex items-center justify-between gap-6">
        <a
          href="#home"
          className="flex items-center gap-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-secondary rounded-full pr-2 shrink-0"
        >
          <div className="w-11 h-11 rounded-full overflow-hidden border-2 border-golden-amber shadow-sm shrink-0 bg-light-surface-card">
            <SafeImage
              src={CAFE_IMAGES.logo}
              alt="MB's Cafe original logo"
              className="w-full h-full object-cover scale-110"
              fallbackLabel="MB"
              loading="eager"
            />
          </div>
          <div className="flex flex-col">
            <span className="font-title text-title-md text-espresso leading-tight whitespace-nowrap">
              {CAFE_INFO.name}
            </span>
            <span className="font-marathi text-label-sm text-light-on-surface-variant leading-tight whitespace-nowrap">
              {CAFE_INFO.marathiSub}
            </span>
          </div>
        </a>

        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex items-center lg:gap-4 xl:gap-6"
        >
          {NAV_LINKS.map((link, idx) => (
            <a
              key={link.href}
              href={link.href}
              className={`font-label text-label-md xl:text-label-lg whitespace-nowrap shrink-0 transition-colors duration-150 ${
                idx === 0
                  ? 'text-espresso hover:text-light-accent'
                  : 'text-light-on-surface-variant hover:text-light-accent'
              }`}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2 shrink-0">
          <a
            href={CAFE_INFO.phoneTel}
            aria-label="Call MB's Cafe"
            className="hidden xl:inline-flex items-center justify-center gap-1.5 rounded-full bg-light-surface-card text-espresso border border-light-outline-variant px-4 py-2 font-label text-label-md hover:bg-light-surface-container-low transition-colors duration-150 whitespace-nowrap shrink-0"
          >
            <Phone className="w-4 h-4 text-light-secondary" aria-hidden="true" />
            <span className="tabular-nums">{CAFE_INFO.phoneDisplay}</span>
          </a>

          <a
            href={`${CAFE_INFO.whatsappBase}?text=${encodeURIComponent(
              "Hello MB's Cafe, I would like to enquire about a table."
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Chat on WhatsApp"
            className="hidden md:inline-flex lg:hidden xl:inline-flex items-center justify-center gap-1.5 rounded-full bg-light-secondary text-light-on-secondary px-4 py-2 font-label text-label-md hover:bg-light-primary transition-colors duration-150 whitespace-nowrap shrink-0"
          >
            <MessageCircle className="w-4 h-4" aria-hidden="true" />
            <span>WhatsApp</span>
          </a>

          <a
            href="#reservation"
            className="hidden sm:inline-flex items-center justify-center gap-2 rounded-full bg-light-accent text-light-on-accent px-4 xl:px-5 py-2.5 font-label text-label-md xl:text-label-lg transition-transform duration-150 ease-out hover:-translate-y-0.5 hover:bg-walnut-brown focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-secondary focus-visible:ring-offset-2 whitespace-nowrap shrink-0"
          >
            <span>Reserve a Table</span>
          </a>

          <button
            type="button"
            aria-label={drawerOpen ? 'Close navigation menu' : 'Toggle navigation menu'}
            aria-expanded={drawerOpen}
            aria-controls="mobileDrawer"
            onClick={() => setDrawerOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-full bg-light-surface-card text-espresso border border-light-outline-variant hover:bg-light-surface-container-low focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-secondary cursor-pointer"
          >
            {drawerOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {drawerOpen && (
        <div
          id="mobileDrawer"
          className="lg:hidden bg-light-surface-card border-t border-light-outline-variant/50 px-page-margin py-gutter-lg shadow-lg"
        >
          <nav aria-label="Mobile Navigation" className="flex flex-col gap-3">
            {NAV_LINKS.map((link, idx) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setDrawerOpen(false)}
                className={`font-label text-label-lg py-1.5 ${
                  idx === 0 ? 'text-espresso' : 'text-light-on-surface-variant'
                } hover:text-light-accent`}
              >
                {link.label}
              </a>
            ))}
            <div className="grid grid-cols-2 gap-2 pt-2">
              <a
                href={CAFE_INFO.phoneTel}
                className="inline-flex items-center justify-center gap-1.5 rounded-full bg-light-surface-container text-espresso px-4 py-3 font-label text-label-md"
              >
                Call Now
              </a>
              <a
                href={`${CAFE_INFO.whatsappBase}?text=${encodeURIComponent("Hello MB's Cafe")}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-1.5 rounded-full bg-light-secondary text-light-on-secondary px-4 py-3 font-label text-label-md"
              >
                WhatsApp
              </a>
            </div>
            <a
              href="#reservation"
              onClick={() => setDrawerOpen(false)}
              className="inline-flex items-center justify-center rounded-full bg-light-accent text-light-on-accent px-6 py-3 font-label text-label-lg"
            >
              Reserve a Table
            </a>
          </nav>
        </div>
      )}
    </header>
  );
};
