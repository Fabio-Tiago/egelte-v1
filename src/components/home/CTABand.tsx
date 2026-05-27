import { Link } from '@/i18n/routing';
import { useTranslations } from 'next-intl';
import { ArrowUpRight } from 'lucide-react';

export function CTABand() {
  const t = useTranslations('CTABand');

  return (
    <section className="relative overflow-hidden bg-ink-900 text-white">
      {/* Background pattern */}
      <div
        className="absolute inset-0 opacity-[0.08]"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(0,198,220,0.8) 1px, transparent 1px), linear-gradient(to bottom, rgba(0,198,220,0.8) 1px, transparent 1px)',
          backgroundSize: '48px 48px',
        }}
        aria-hidden
      />

      {/* Accent diagonal */}
      <div className="absolute right-0 top-0 bottom-0 w-[40%] bg-gradient-to-l from-cyan-500/15 to-transparent" />

      <div className="container-egelte relative z-10 flex flex-col items-start justify-between gap-8 py-16 lg:flex-row lg:items-center lg:py-20">
        <div className="max-w-2xl">
          <div className="mb-4 flex items-center gap-3">
            <span className="h-px w-8 bg-cyan-500" aria-hidden />
            <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-cyan-400">
              Próximo passo
            </span>
          </div>
          <h2 className="h-display mb-3 text-balance text-3xl font-medium lg:text-5xl">
            {t('title')}
          </h2>
          <p className="text-balance text-base text-steel-300 lg:text-lg">
            {t('subtitle')}
          </p>
        </div>

        <Link
          href="/orcamento"
          className="group inline-flex items-center gap-3 bg-cyan-500 px-8 py-4 font-medium text-white transition-all hover:bg-cyan-400 hover:gap-4"
        >
          {t('button')}
          <ArrowUpRight
            className="h-5 w-5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            strokeWidth={2}
          />
        </Link>
      </div>
    </section>
  );
}
