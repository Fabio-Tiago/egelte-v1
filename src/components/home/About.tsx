import { Link } from '@/i18n/routing';
import { useTranslations } from 'next-intl';
import { Check, ArrowUpRight } from 'lucide-react';

const checks = ['team', 'national', 'rigor', 'transparency'] as const;

export function About() {
  const t = useTranslations('About');

  return (
    <section className="bg-white py-24 lg:py-32">
      <div className="container-egelte">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-20">
          {/* Text */}
          <div>
            <p className="label-eyebrow mb-4">/ {t('eyebrow')}</p>
            <h2 className="h-display mb-8 text-balance text-4xl font-medium text-ink-800 lg:text-5xl">
              {t('title')}
            </h2>

            <div className="space-y-5 text-base leading-relaxed text-steel-600 lg:text-lg">
              <p>{t('p1')}</p>
              <p>{t('p2')}</p>
            </div>

            <ul className="mt-10 space-y-3">
              {checks.map((key) => (
                <li key={key} className="flex items-center gap-3">
                  <span className="flex h-5 w-5 items-center justify-center bg-cyan-500/10">
                    <Check className="h-3 w-3 text-cyan-600" strokeWidth={3} />
                  </span>
                  <span className="text-sm font-medium text-ink-800 lg:text-base">
                    {t(`checks.${key}`)}
                  </span>
                </li>
              ))}
            </ul>

            <Link
              href="/quem-somos"
              className="mt-12 inline-flex items-center gap-2 border-b-2 border-cyan-500 pb-1 font-medium text-ink-800 transition-colors hover:text-cyan-600"
            >
              {t('cta')}
              <ArrowUpRight className="h-4 w-4" strokeWidth={2} />
            </Link>
          </div>

          {/* Visual */}
          <div className="relative">
            <div className="relative aspect-[4/5] overflow-hidden bg-ink-800">
              {/* Gradient simulando foto - substituir por <Image> com foto real */}
              <div
                className="absolute inset-0"
                style={{
                  background:
                    'linear-gradient(135deg, #183d62 0%, #0f2a44 60%, #00c6dc 130%)',
                }}
              />
              {/* Grid overlay */}
              <div
                className="absolute inset-0 opacity-25"
                style={{
                  backgroundImage:
                    'linear-gradient(to right, rgba(255,255,255,0.15) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.15) 1px, transparent 1px)',
                  backgroundSize: '48px 48px',
                }}
              />

              {/* Technical corner */}
              <div className="absolute left-4 top-4 flex items-center gap-2">
                <span className="h-2 w-2 bg-cyan-400" aria-hidden />
                <span className="font-mono text-[9px] uppercase tracking-[0.22em] text-cyan-300">
                  Projeto 042 · 2024
                </span>
              </div>

              {/* Tag */}
              <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between bg-white/95 px-4 py-3 backdrop-blur-sm">
                <span className="text-xs font-medium text-ink-800">
                  {t('imageTag')}
                </span>
                <ArrowUpRight className="h-4 w-4 text-cyan-600" strokeWidth={2} />
              </div>
            </div>

            {/* Floating mini stat */}
            <div className="absolute -bottom-6 -left-6 hidden border-l-2 border-cyan-500 bg-white p-5 shadow-lg lg:block">
              <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-steel-500">
                EST.
              </div>
              <div className="h-display text-3xl font-medium text-ink-800">
                1979
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
