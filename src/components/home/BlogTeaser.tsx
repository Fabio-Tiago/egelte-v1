import { Link } from '@/i18n/routing';
import { useTranslations } from 'next-intl';
import { ArrowUpRight } from 'lucide-react';

const posts = [
  { key: 'p1', gradient: 'from-ink-800 via-ink-900 to-cyan-700' },
  { key: 'p2', gradient: 'from-ink-950 via-ink-800 to-ink-700' },
  { key: 'p3', gradient: 'from-cyan-600 via-ink-800 to-ink-950' },
] as const;

export function BlogTeaser() {
  const t = useTranslations('BlogTeaser');

  return (
    <section className="bg-steel-100/40 py-24 lg:py-32">
      <div className="container-egelte">
        <div className="mb-16 flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="label-eyebrow mb-4">/ {t('eyebrow')}</p>
            <h2 className="h-display mb-4 text-balance text-4xl font-medium text-ink-800 lg:text-5xl">
              {t('title')}
            </h2>
            <p className="text-base text-steel-600 lg:text-lg">{t('subtitle')}</p>
          </div>

          <Link
            href="/blog"
            className="inline-flex items-center gap-2 border border-ink-800 px-6 py-3 text-sm font-medium text-ink-800 transition-all hover:bg-ink-800 hover:text-white"
          >
            {t('viewAll')}
            <ArrowUpRight className="h-4 w-4" strokeWidth={2} />
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {posts.map(({ key, gradient }) => (
            <Link
              key={key}
              href="/blog"
              className="group flex flex-col bg-white transition-all hover:shadow-lg"
            >
              {/* Image / Gradient */}
              <div
                className={`relative aspect-[16/10] overflow-hidden bg-gradient-to-br ${gradient}`}
              >
                <div
                  className="absolute inset-0 opacity-30"
                  style={{
                    backgroundImage:
                      'linear-gradient(to right, rgba(255,255,255,0.12) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.12) 1px, transparent 1px)',
                    backgroundSize: '36px 36px',
                  }}
                />
                <div className="absolute left-4 top-4 inline-block bg-white/95 px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-ink-800">
                  {t(`posts.${key}.category`)}
                </div>
              </div>

              {/* Body */}
              <div className="flex flex-1 flex-col p-6">
                <div className="mb-3 font-mono text-[10px] uppercase tracking-[0.18em] text-steel-500">
                  {t(`posts.${key}.date`)}
                </div>
                <h3 className="h-display mb-5 flex-1 text-balance text-xl font-medium leading-tight text-ink-800 transition-colors group-hover:text-cyan-600">
                  {t(`posts.${key}.title`)}
                </h3>
                <div className="flex items-center gap-2 text-sm font-medium text-cyan-600">
                  {t('readMore')}
                  <ArrowUpRight
                    className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    strokeWidth={2}
                  />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
