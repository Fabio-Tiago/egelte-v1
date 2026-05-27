import { Link } from '@/i18n/routing';
import { useTranslations } from 'next-intl';
import {
  Warehouse,
  Anchor,
  Cylinder,
  Factory,
  Zap,
  Building2,
  Sprout,
  ArrowUpRight,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

interface Segment {
  key: 'warehousing' | 'ports' | 'tanks' | 'sugar' | 'energy' | 'industrial' | 'fertilizer';
  Icon: LucideIcon;
  code: string;
}

const segments: Segment[] = [
  { key: 'warehousing', Icon: Warehouse, code: '01' },
  { key: 'ports', Icon: Anchor, code: '02' },
  { key: 'tanks', Icon: Cylinder, code: '03' },
  { key: 'sugar', Icon: Factory, code: '04' },
  { key: 'energy', Icon: Zap, code: '05' },
  { key: 'industrial', Icon: Building2, code: '06' },
  { key: 'fertilizer', Icon: Sprout, code: '07' },
];

export function Segments() {
  const t = useTranslations('Segments');

  return (
    <section className="relative bg-steel-100/40 py-24 lg:py-32">
      <div className="container-egelte">
        <div className="mb-16 grid grid-cols-1 items-end gap-8 lg:grid-cols-2 lg:gap-16">
          <div>
            <p className="label-eyebrow mb-4">/ {t('eyebrow')}</p>
            <h2 className="h-display text-balance text-4xl font-medium text-ink-800 lg:text-5xl">
              {t('title')}
            </h2>
          </div>
          <p className="max-w-xl text-balance text-base leading-relaxed text-steel-600 lg:text-lg">
            {t('subtitle')}
          </p>
        </div>

        <div className="grid grid-cols-1 gap-px bg-steel-200 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {segments.map(({ key, Icon, code }) => (
            <Link
              key={key}
              href="/atuacao"
              className="group relative flex flex-col bg-white p-7 transition-all duration-300 hover:bg-ink-950"
            >
              {/* Code marker */}
              <span className="absolute right-5 top-5 font-mono text-[10px] tracking-wider text-steel-400 transition-colors group-hover:text-cyan-500">
                {code}
              </span>

              {/* Icon container */}
              <div className="mb-8 flex h-12 w-12 items-center justify-center border border-ink-800/15 bg-white text-ink-800 transition-all duration-300 group-hover:border-cyan-500 group-hover:bg-cyan-500/10 group-hover:text-cyan-400">
                <Icon className="h-5 w-5" strokeWidth={1.5} />
              </div>

              <h3 className="h-display mb-3 text-xl font-medium text-ink-800 transition-colors group-hover:text-white">
                {t(`items.${key}.title`)}
              </h3>
              <p className="mb-8 text-sm leading-relaxed text-steel-600 transition-colors group-hover:text-steel-300">
                {t(`items.${key}.desc`)}
              </p>

              <div className="mt-auto flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-cyan-600 transition-colors group-hover:text-cyan-400">
                {t('learnMore')}
                <ArrowUpRight
                  className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  strokeWidth={2}
                />
              </div>
            </Link>
          ))}

          {/* CTA card */}
          <Link
            href="/atuacao"
            className="group relative flex flex-col justify-between bg-cyan-500 p-7 text-white transition-all hover:bg-cyan-600"
          >
            <span className="absolute right-5 top-5 font-mono text-[10px] tracking-wider text-white/60">
              +
            </span>
            <div>
              <div className="mb-8 flex h-12 w-12 items-center justify-center border border-white/30 text-white">
                <ArrowUpRight className="h-5 w-5" strokeWidth={1.75} />
              </div>
              <h3 className="h-display text-xl font-medium leading-tight">
                {t('learnMore')} →
              </h3>
            </div>
            <p className="mt-8 font-mono text-[11px] uppercase tracking-[0.18em] text-white/80">
              Todas as áreas
            </p>
          </Link>
        </div>
      </div>
    </section>
  );
}
