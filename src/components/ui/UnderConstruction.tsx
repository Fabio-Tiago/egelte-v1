import { Link } from '@/i18n/routing';
import { useTranslations } from 'next-intl';
import { ArrowLeft, Construction } from 'lucide-react';

interface UnderConstructionProps {
  pageTitle: string;
}

export function UnderConstruction({ pageTitle }: UnderConstructionProps) {
  const t = useTranslations('Pages.underConstruction');

  return (
    <section className="relative min-h-[70vh] bg-white">
      {/* Background grid */}
      <div
        className="absolute inset-0 opacity-30"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(24,61,98,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(24,61,98,0.06) 1px, transparent 1px)',
          backgroundSize: '48px 48px',
        }}
        aria-hidden
      />

      <div className="container-egelte relative z-10 flex min-h-[70vh] flex-col items-center justify-center py-24 text-center">
        <div className="mb-8 flex h-16 w-16 items-center justify-center border border-cyan-500/30 bg-cyan-500/5">
          <Construction className="h-7 w-7 text-cyan-600" strokeWidth={1.5} />
        </div>

        <p className="label-eyebrow mb-4">/ {pageTitle}</p>

        <h1 className="h-display mb-4 max-w-2xl text-balance text-4xl font-medium text-ink-800 lg:text-5xl">
          {t('title')}
        </h1>

        <p className="mb-10 max-w-md text-balance text-base text-steel-600 lg:text-lg">
          {t('subtitle')}
        </p>

        <Link
          href="/"
          className="inline-flex items-center gap-2 border border-ink-800 px-6 py-3 text-sm font-medium text-ink-800 transition-all hover:bg-ink-800 hover:text-white"
        >
          <ArrowLeft className="h-4 w-4" strokeWidth={2} />
          {t('back')}
        </Link>
      </div>
    </section>
  );
}
