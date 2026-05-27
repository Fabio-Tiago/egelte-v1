import { Link } from '@/i18n/routing';
import { useTranslations } from 'next-intl';
import { ArrowUpRight, ArrowDown } from 'lucide-react';

export function Hero() {
  const t = useTranslations('Hero');

  return (
    <section className="relative overflow-hidden bg-ink-950 text-white">
      {/* Background technical pattern */}
      <div
        className="absolute inset-0 opacity-[0.15]"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(0,198,220,0.6) 1px, transparent 1px), linear-gradient(to bottom, rgba(0,198,220,0.6) 1px, transparent 1px)',
          backgroundSize: '64px 64px',
          maskImage:
            'radial-gradient(ellipse 80% 60% at 70% 50%, black 30%, transparent 80%)',
        }}
        aria-hidden
      />

      {/* Diagonal accent */}
      <div
        className="absolute right-0 top-0 h-full w-[55%] opacity-30"
        style={{
          backgroundImage:
            'repeating-linear-gradient(45deg, transparent 0, transparent 30px, rgba(0,198,220,0.06) 30px, rgba(0,198,220,0.06) 31px)',
        }}
        aria-hidden
      />

      {/* Bottom edge accent */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-cyan-500/60 to-transparent" />

      <div className="container-egelte relative z-10 grid min-h-[680px] grid-cols-1 items-center py-24 lg:min-h-[760px] lg:py-32">
        <div className="max-w-3xl">
          {/* Eyebrow */}
          <div className="mb-8 flex items-center gap-3 animate-fade-in">
            <span className="h-px w-10 bg-cyan-500" aria-hidden />
            <span className="font-mono text-[11px] font-medium uppercase tracking-[0.28em] text-cyan-400">
              {t('eyebrow')}
            </span>
          </div>

          {/* H1 */}
          <h1
            className="h-display mb-8 text-balance text-5xl font-medium text-white opacity-0 animate-fade-up md:text-6xl lg:text-[78px]"
            style={{ animationDelay: '120ms' }}
          >
            {t('titleStart')}{' '}
            <span className="relative inline-block text-cyan-400">
              {t('titleAccent')}
              <span
                className="absolute -bottom-2 left-0 right-0 h-1 bg-cyan-500"
                aria-hidden
              />
            </span>
          </h1>

          {/* Subtitle */}
          <p
            className="mb-12 max-w-xl text-balance text-lg leading-relaxed text-steel-300 opacity-0 animate-fade-up lg:text-xl"
            style={{ animationDelay: '260ms' }}
          >
            {t('subtitle')}
          </p>

          {/* CTAs */}
          <div
            className="flex flex-col gap-3 opacity-0 animate-fade-up sm:flex-row"
            style={{ animationDelay: '380ms' }}
          >
            <Link href="/obras" className="btn-primary group">
              {t('ctaPrimary')}
              <ArrowUpRight
                className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                strokeWidth={2}
              />
            </Link>
            <Link href="/orcamento" className="btn-ghost-light group">
              {t('ctaSecondary')}
              <ArrowUpRight
                className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                strokeWidth={2}
              />
            </Link>
          </div>
        </div>

        {/* Scroll hint */}
        <div
          className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 items-center gap-2 opacity-0 animate-fade-in lg:flex"
          style={{ animationDelay: '700ms' }}
        >
          <ArrowDown className="h-4 w-4 text-cyan-500 animate-bounce" strokeWidth={2} />
          <span className="font-mono text-[10px] uppercase tracking-[0.24em] text-steel-400">
            {t('scrollHint')}
          </span>
        </div>

        {/* Side technical marker (right) */}
        <div className="absolute right-6 top-1/2 hidden -translate-y-1/2 flex-col items-center gap-3 lg:flex">
          <span className="font-mono text-[9px] uppercase tracking-[0.28em] text-cyan-500/70">
            EST · 1979
          </span>
          <span className="h-24 w-px bg-cyan-500/30" aria-hidden />
          <span className="font-mono text-[9px] uppercase tracking-[0.28em] text-cyan-500/70">
            BR · MS
          </span>
        </div>
      </div>
    </section>
  );
}
