'use client';

import React, { useEffect, useRef, useState } from 'react';
import { usePathname } from 'next/navigation';
import { FileText, Github, Linkedin, Mail, Menu, X } from 'lucide-react';
import { PORTFOLIO_CONFIG, SocialLinkItem } from '@/data/portfolio';
import { LiquidGlassSurface, useLiquidGlass } from '@/components/LiquidGlassSurface';
import { Monogram } from '@/components/Monogram';

function SocialIcon({ id }: { id: SocialLinkItem['id'] }) {
  switch (id) {
    case 'email':
      return <Mail size={15} strokeWidth={1.75} aria-hidden="true" />;
    case 'linkedin':
      return <Linkedin size={15} strokeWidth={1.75} aria-hidden="true" />;
    case 'github':
      return <Github size={15} strokeWidth={1.75} aria-hidden="true" />;
    case 'resume':
      return <FileText size={15} strokeWidth={1.75} aria-hidden="true" />;
  }
}

function CircularGlassButton({
  item,
  tone,
  onUnconfiguredClick,
}: {
  item: SocialLinkItem;
  tone: 'dark' | 'light';
  onUnconfiguredClick: (item: SocialLinkItem) => void;
}) {
  const anchorRef = useRef<HTMLAnchorElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  useLiquidGlass(anchorRef, { interactive: true, haloSize: 96 });
  useLiquidGlass(buttonRef, { interactive: true, haloSize: 96 });

  const toneClasses =
    tone === 'light'
      ? 'liquid-glass--light text-[#302119]/80 hover:text-[#302119]'
      : 'text-[#D9C3A5] hover:text-[#F5EBDD]';

  const sharedClasses = `liquid-glass liquid-glass--hover liquid-glass-halo inline-flex h-8 w-8 sm:h-9 sm:w-9 items-center justify-center rounded-full transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C46D4E] cursor-pointer ${toneClasses}`;

  if (item.href) {
    const isExternal = item.href.startsWith('http');
    return (
      <a
        ref={anchorRef}
        href={item.href}
        target={isExternal ? '_blank' : undefined}
        rel={isExternal ? 'noopener noreferrer' : undefined}
        aria-label={item.label}
        title={item.label}
        className={sharedClasses}
      >
        <SocialIcon id={item.id} />
      </a>
    );
  }

  return (
    <button
      ref={buttonRef}
      type="button"
      onClick={() => onUnconfiguredClick(item)}
      aria-label={`${item.label} (link not configured yet)`}
      title={item.label}
      className={sharedClasses}
    >
      <SocialIcon id={item.id} />
    </button>
  );
}

export function Navbar() {
  const pathname = usePathname();
  const isHomePage = pathname === '/';
  const [activeHint, setActiveHint] = useState<SocialLinkItem | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [navTone, setNavTone] = useState<'dark' | 'light'>(isHomePage ? 'dark' : 'light');
  const mobileToggleRef = useRef<HTMLButtonElement>(null);
  const popoverRef = useRef<HTMLDivElement>(null);

  useLiquidGlass(mobileToggleRef, { interactive: true, haloSize: 96 });

  useEffect(() => {
    if (!isHomePage) {
      setNavTone('light');
      return;
    }

    const updateTone = () => {
      const workEl = document.getElementById('work');
      if (!workEl) {
        setNavTone('dark');
        return;
      }
      const rect = workEl.getBoundingClientRect();
      const aboutEl = document.getElementById('about');
      const aboutRect = aboutEl?.getBoundingClientRect();
      const heroTrack = document.getElementById('top')?.parentElement;
      const heroRect = heroTrack?.getBoundingClientRect();
      const portalDone = heroRect ? heroRect.bottom <= window.innerHeight + 60 : rect.top <= 56;
      const lightBottom = aboutRect ? aboutRect.bottom : rect.bottom;
      setNavTone(portalDone && rect.top <= 56 && lightBottom > 56 ? 'light' : 'dark');
    };

    updateTone();
    window.addEventListener('scroll', updateTone, { passive: true });
    window.addEventListener('resize', updateTone, { passive: true });
    return () => {
      window.removeEventListener('scroll', updateTone);
      window.removeEventListener('resize', updateTone);
    };
  }, [isHomePage]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveHint(null);
        setMobileMenuOpen(false);
      }
    };
    const onPointerDown = (e: PointerEvent) => {
      if (popoverRef.current && !popoverRef.current.contains(e.target as Node)) {
        setActiveHint(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('pointerdown', onPointerDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('pointerdown', onPointerDown);
    };
  }, []);

  const resolveHref = (href: string) => (isHomePage || !href.startsWith('#') ? href : `/${href}`);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    setMobileMenuOpen(false);
    if (!isHomePage || !href.startsWith('#')) return;
    const targetId = href.slice(1);
    const targetEl = document.getElementById(targetId);
    if (targetEl) {
      e.preventDefault();
      targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
      window.history.replaceState(null, '', href);
    }
  };

  return (
    <header className="fixed inset-x-0 top-0 z-40 px-5 pt-4 sm:px-8 sm:pt-5 lg:px-14 lg:pt-6">
      <div className="mx-auto flex max-w-[1699px] items-center justify-between lg:grid lg:grid-cols-[1fr_auto_1fr]">
        {/* Left: Personal Monogram */}
        <div className="flex items-center">
          <a
            href={resolveHref('#top')}
            onClick={(e) => handleNavClick(e, '#top')}
            aria-label="Maahir Bhavsar — Back to top"
            className="inline-flex items-center rounded-md py-1 pr-2 transition-opacity duration-200 hover:opacity-80 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C46D4E]"
          >
            <Monogram tone={navTone} className="h-[24px] w-auto sm:h-[26px]" />
          </a>
        </div>

        {/* Center: Floating Liquid Glass Navigation Pill */}
        <nav aria-label="Primary navigation" className="hidden justify-center lg:flex">
          <LiquidGlassSurface
            interactive
            haloSize={128}
            className={`flex items-center gap-9 rounded-full px-7 py-2.5 transition-colors duration-300 ${
              navTone === 'light' ? 'liquid-glass--light' : ''
            }`}
          >
            {PORTFOLIO_CONFIG.navigation.map((item) => (
              <a
                key={item.id}
                href={resolveHref(item.href)}
                onClick={(e) => handleNavClick(e, item.href)}
                className={`text-[13px] font-medium tracking-[0.01em] transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C46D4E] ${
                  navTone === 'light'
                    ? 'text-[#302119]/78 hover:text-[#302119]'
                    : 'text-[#D9C3A5]/85 hover:text-[#F5EBDD]'
                }`}
              >
                {item.label}
              </a>
            ))}
          </LiquidGlassSurface>
        </nav>

        {/* Right: Circular Liquid Glass Social & Utility Controls */}
        <div className="relative flex shrink-0 items-center justify-end gap-1.5 sm:gap-2.5" ref={popoverRef}>
          {PORTFOLIO_CONFIG.socials.map((social) => (
            <div key={social.id} className={social.id === 'resume' ? 'hidden sm:inline-flex' : 'inline-flex'}>
              <CircularGlassButton
                item={social}
                tone={navTone}
                onUnconfiguredClick={(clicked) =>
                  setActiveHint((prev) => (prev?.id === clicked.id ? null : clicked))
                }
              />
            </div>
          ))}

          {/* Mobile/Tablet Menu Trigger */}
          <button
            ref={mobileToggleRef}
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className={`liquid-glass liquid-glass--hover liquid-glass-halo inline-flex h-8 w-8 sm:h-9 sm:w-9 items-center justify-center rounded-full lg:hidden cursor-pointer ${
              navTone === 'light' ? 'liquid-glass--light text-[#302119]' : 'text-[#F5EBDD]'
            }`}
          >
            {mobileMenuOpen ? <X size={16} /> : <Menu size={16} />}
          </button>

          {/* Popover for unconfigured external links (never fabricates URLs) */}
          {activeHint && (
            <div
              role="status"
              className="liquid-glass-menu absolute right-0 top-12 z-50 w-72 p-3.5 text-left"
            >
              <div className="flex items-start justify-between gap-2">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[#E38C70]">
                    {activeHint.label}
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-[#F5EBDD]/85">
                    {activeHint.setupHint}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveHint(null)}
                  aria-label="Dismiss notice"
                  className="rounded p-0.5 text-[#D9C3A5]/70 transition-colors hover:text-[#F5EBDD] cursor-pointer"
                >
                  <X size={14} />
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Mobile/Tablet Navigation Drawer */}
      {mobileMenuOpen && (
        <nav
          aria-label="Mobile navigation"
          className="liquid-glass-menu mx-auto mt-3 flex max-w-md flex-col gap-1 p-2.5 lg:hidden"
        >
          {PORTFOLIO_CONFIG.navigation.map((item) => (
            <a
              key={item.id}
              href={resolveHref(item.href)}
              onClick={(e) => handleNavClick(e, item.href)}
              className="rounded-lg px-3.5 py-2 text-sm font-medium text-[#D9C3A5] transition-colors hover:bg-[#F5EBDD]/8 hover:text-[#F5EBDD]"
            >
              {item.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}
