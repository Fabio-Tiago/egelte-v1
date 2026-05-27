'use client';

import { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import { Link } from '@/i18n/routing';
import { useTranslations } from 'next-intl';
import { Menu, X, ArrowUpRight, ChevronDown } from 'lucide-react';
import { LanguageSwitcher } from './LanguageSwitcher';
import { cn } from '@/lib/utils';

export function Header() {
  const t = useTranslations('Nav');
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [aboutOpen, setAboutOpen] = useState(false);
  const [mobileAboutOpen, setMobileAboutOpen] = useState(false);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (mobileOpen) document.body.style.overflow = 'hidden';
    else document.body.style.overflow = '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  // Subitens do dropdown "Sobre"
  const aboutItems = [
    { href: '/quem-somos' as const, label: t('about') },
    { href: '/politicas' as const, label: t('policies') },
    { href: '/transparencia' as const, label: t('transparency') },
  ];

  const mainItems = [
    { href: '/atuacao' as const, label: t('expertise') },
    { href: '/obras' as const, label: t('projects') },
    { href: '/blog' as const, label: t('blog') },
    { href: '/contato' as const, label: t('contact') },
  ];

  const openAbout = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setAboutOpen(true);
  };

  const scheduleCloseAbout = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    closeTimer.current = setTimeout(() => setAboutOpen(false), 120);
  };

  return (
    <>
      <header
        className={cn(
          'fixed left-0 right-0 top-0 z-40 transition-all duration-300',
          scrolled
            ? 'bg-white/95 backdrop-blur-md shadow-[0_1px_0_rgba(24,61,98,0.08)]'
            : 'bg-white'
        )}
      >
        <div className="container-egelte flex h-20 items-center justify-between">
          <Link href="/" aria-label="Egelte Engenharia" className="block">
            <Image
              src="/logo-egelte.webp"
              alt="Egelte Engenharia"
              width={180}
              height={36}
              priority
              className="h-7 w-auto lg:h-8"
            />
          </Link>

          <nav className="hidden items-center gap-9 lg:flex" aria-label="Principal">
            {/* Dropdown: Sobre */}
            <div
              className="relative"
              onMouseEnter={openAbout}
              onMouseLeave={scheduleCloseAbout}
            >
              <button
                type="button"
                onClick={() => setAboutOpen(!aboutOpen)}
                aria-expanded={aboutOpen}
                aria-haspopup="true"
                className="inline-flex items-center gap-1 text-sm font-medium text-ink-800 transition-colors hover:text-cyan-600"
              >
                {t('aboutGroup')}
                <ChevronDown
                  className={cn(
                    'h-3.5 w-3.5 transition-transform duration-200',
                    aboutOpen && 'rotate-180'
                  )}
                  strokeWidth={2}
                />
              </button>

              {/* Dropdown panel */}
              <div
                className={cn(
                  'absolute left-1/2 top-full -translate-x-1/2 pt-3 transition-all duration-150',
                  aboutOpen
                    ? 'pointer-events-auto opacity-100 translate-y-0'
                    : 'pointer-events-none -translate-y-1 opacity-0'
                )}
              >
                <div className="w-56 border border-steel-200 bg-white shadow-lg">
                  {/* Top accent line */}
                  <div className="h-0.5 bg-cyan-500" />
                  <ul className="py-1.5">
                    {aboutItems.map((item) => (
                      <li key={item.href}>
                        <Link
                          href={item.href}
                          onClick={() => setAboutOpen(false)}
                          className="group flex items-center justify-between px-5 py-2.5 text-sm font-medium text-ink-800 transition-colors hover:bg-steel-100 hover:text-cyan-600"
                        >
                          {item.label}
                          <ArrowUpRight
                            className="h-3.5 w-3.5 opacity-0 transition-opacity group-hover:opacity-100"
                            strokeWidth={2}
                          />
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            {mainItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="relative text-sm font-medium text-ink-800 transition-colors hover:text-cyan-600"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="hidden items-center gap-3 lg:flex">
            <LanguageSwitcher variant="dark" />
            <Link
              href="/contato"
              className="inline-flex items-center gap-1.5 bg-ink-800 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-cyan-600"
            >
              {t('talkToUs')}
              <ArrowUpRight className="h-4 w-4" strokeWidth={2} />
            </Link>
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            className="-mr-2 p-2 text-ink-800 lg:hidden"
            aria-label={t('openMenu')}
          >
            <Menu className="h-6 w-6" strokeWidth={1.75} />
          </button>
        </div>

        {/* Technical line accent */}
        <div className="h-px w-full bg-gradient-to-r from-transparent via-ink-100 to-transparent" />
      </header>

      {/* Mobile menu */}
      <div
        className={cn(
          'fixed inset-0 z-50 transition-opacity duration-300 lg:hidden',
          mobileOpen ? 'visible opacity-100' : 'invisible opacity-0'
        )}
        aria-hidden={!mobileOpen}
      >
        <div
          className="absolute inset-0 bg-ink-950/60 backdrop-blur-sm"
          onClick={() => setMobileOpen(false)}
        />
        <div
          className={cn(
            'absolute right-0 top-0 flex h-full w-full max-w-md flex-col bg-white transition-transform duration-300',
            mobileOpen ? 'translate-x-0' : 'translate-x-full'
          )}
        >
          <div className="flex h-20 items-center justify-between px-6">
            <Image
              src="/logo-egelte.webp"
              alt="Egelte"
              width={140}
              height={28}
              className="h-7 w-auto"
            />
            <button
              type="button"
              onClick={() => setMobileOpen(false)}
              className="-mr-2 p-2 text-ink-800"
              aria-label={t('closeMenu')}
            >
              <X className="h-6 w-6" strokeWidth={1.75} />
            </button>
          </div>

          <nav className="flex-1 overflow-y-auto px-6 py-4" aria-label="Mobile">
            <ul className="space-y-1">
              {/* About group expansível no mobile */}
              <li>
                <button
                  type="button"
                  onClick={() => setMobileAboutOpen(!mobileAboutOpen)}
                  aria-expanded={mobileAboutOpen}
                  className="flex w-full items-center justify-between border-b border-steel-200 py-4 text-left font-display text-2xl font-medium text-ink-800"
                >
                  {t('aboutGroup')}
                  <ChevronDown
                    className={cn(
                      'h-5 w-5 text-cyan-500 transition-transform',
                      mobileAboutOpen && 'rotate-180'
                    )}
                    strokeWidth={2}
                  />
                </button>
                <div
                  className={cn(
                    'overflow-hidden border-b border-steel-200 transition-all duration-300',
                    mobileAboutOpen ? 'max-h-64 py-2' : 'max-h-0'
                  )}
                >
                  <ul className="space-y-1 pl-4">
                    {aboutItems.map((item) => (
                      <li key={item.href}>
                        <Link
                          href={item.href}
                          onClick={() => setMobileOpen(false)}
                          className="flex items-center justify-between py-2.5 font-sans text-base font-medium text-steel-600 hover:text-cyan-600"
                        >
                          {item.label}
                          <ArrowUpRight className="h-4 w-4 text-cyan-500" strokeWidth={1.75} />
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </li>

              {mainItems.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className="flex items-center justify-between border-b border-steel-200 py-4 font-display text-2xl font-medium text-ink-800"
                  >
                    {item.label}
                    <ArrowUpRight
                      className="h-5 w-5 text-cyan-500"
                      strokeWidth={1.75}
                    />
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="border-t border-steel-200 p-6">
            <Link
              href="/contato"
              onClick={() => setMobileOpen(false)}
              className="mb-4 flex w-full items-center justify-center gap-2 bg-ink-800 px-6 py-3.5 text-sm font-medium text-white"
            >
              {t('talkToUs')}
              <ArrowUpRight className="h-4 w-4" strokeWidth={2} />
            </Link>
            <div className="flex items-center justify-between">
              <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-steel-500">
                {t('intranet')}
              </span>
              <LanguageSwitcher variant="dark" />
            </div>
          </div>
        </div>
      </div>

      {/* spacer */}
      <div className="h-20" />
    </>
  );
}
