'use client';

import { useState, useTransition } from 'react';
import { useLocale, useTranslations } from 'next-intl';
import { useRouter, usePathname } from '@/i18n/routing';
import { Globe, ChevronDown, Check } from 'lucide-react';
import { cn } from '@/lib/utils';

const locales = [
  { code: 'pt' as const, label: 'PT', name: 'Português' },
  { code: 'en' as const, label: 'EN', name: 'English' },
  { code: 'es' as const, label: 'ES', name: 'Español' },
];

interface LanguageSwitcherProps {
  variant?: 'light' | 'dark';
}

export function LanguageSwitcher({ variant = 'dark' }: LanguageSwitcherProps) {
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();
  const [isPending, startTransition] = useTransition();
  const [open, setOpen] = useState(false);
  const t = useTranslations('Languages');

  const current = locales.find((l) => l.code === locale) ?? locales[0];

  const onSelect = (newLocale: 'pt' | 'en' | 'es') => {
    setOpen(false);
    startTransition(() => {
      // next-intl tipa pathnames literais; em runtime aceita string.
      router.replace(pathname as never, { locale: newLocale });
    });
  };

  const isDark = variant === 'dark';

  return (
    <div className="relative">
      <button
        type="button"
        onClick={() => setOpen(!open)}
        disabled={isPending}
        aria-label={t('label')}
        aria-expanded={open}
        className={cn(
          'inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium tracking-wider transition-colors',
          isDark
            ? 'text-ink-800 hover:text-cyan-600'
            : 'text-white/80 hover:text-white'
        )}
      >
        <Globe className="h-4 w-4" strokeWidth={1.75} />
        <span className="font-mono">{current.label}</span>
        <ChevronDown
          className={cn('h-3.5 w-3.5 transition-transform', open && 'rotate-180')}
          strokeWidth={2}
        />
      </button>

      {open && (
        <>
          <div
            className="fixed inset-0 z-40"
            onClick={() => setOpen(false)}
            aria-hidden
          />
          <div className="absolute right-0 top-full z-50 mt-2 w-44 border border-steel-200 bg-white shadow-lg">
            {locales.map((l) => (
              <button
                key={l.code}
                type="button"
                onClick={() => onSelect(l.code)}
                className={cn(
                  'flex w-full items-center justify-between px-4 py-2.5 text-sm transition-colors hover:bg-steel-100',
                  l.code === locale ? 'text-ink-800 font-medium' : 'text-steel-600'
                )}
              >
                <span>{l.name}</span>
                <span className="flex items-center gap-2">
                  <span className="font-mono text-[11px] text-steel-400">
                    {l.label}
                  </span>
                  {l.code === locale && (
                    <Check className="h-3.5 w-3.5 text-cyan-500" strokeWidth={2.5} />
                  )}
                </span>
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
