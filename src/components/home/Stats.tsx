import { useTranslations } from 'next-intl';

const items = ['years', 'projects', 'segments', 'coverage'] as const;

export function Stats() {
  const t = useTranslations('Stats');

  return (
    <section className="border-b border-steel-200 bg-white">
      <div className="container-egelte py-16 lg:py-20">
        <div className="mb-12 max-w-2xl">
          <p className="label-eyebrow mb-3">/ {t('title')}</p>
          <p className="text-lg text-steel-600 lg:text-xl">{t('subtitle')}</p>
        </div>

        <div className="grid grid-cols-2 gap-y-10 md:grid-cols-4 md:gap-y-0">
          {items.map((key, idx) => (
            <div
              key={key}
              className="relative px-0 md:px-6 md:[&:not(:last-child)]:border-r md:[&:not(:last-child)]:border-steel-200"
            >
              <span className="absolute -left-2 top-1 font-mono text-[10px] text-cyan-500 md:left-0">
                0{idx + 1}
              </span>
              <div className="h-display text-5xl font-medium text-ink-800 md:text-6xl">
                {t(`items.${key}.value`)}
              </div>
              <div className="mt-3 font-mono text-[11px] uppercase tracking-[0.18em] text-steel-500">
                {t(`items.${key}.label`)}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
