import { useTranslations } from 'next-intl';

// Placeholder clientes - substituir por logos reais quando disponíveis
const clients = [
  'CLIENTE 1',
  'CLIENTE 2',
  'CLIENTE 3',
  'CLIENTE 4',
  'CLIENTE 5',
  'CLIENTE 6',
  'CLIENTE 7',
  'CLIENTE 8',
];

export function ClientsBar() {
  const t = useTranslations('Clients');

  return (
    <section className="border-y border-steel-200 bg-white py-16">
      <div className="container-egelte">
        <div className="mb-10 flex flex-col items-center gap-3 text-center">
          <p className="label-eyebrow">/ {t('eyebrow')}</p>
          <h2 className="h-display max-w-2xl text-balance text-3xl font-medium text-ink-800 lg:text-4xl">
            {t('title')}
          </h2>
          <p className="max-w-xl text-sm text-steel-600 lg:text-base">
            {t('subtitle')}
          </p>
        </div>

        {/* Marquee */}
        <div className="relative overflow-hidden mask-fade-edges">
          <div className="flex w-max animate-marquee items-center gap-12">
            {[...clients, ...clients].map((name, idx) => (
              <div
                key={`${name}-${idx}`}
                className="flex h-16 w-44 flex-shrink-0 items-center justify-center border border-steel-200 bg-white px-6 font-mono text-xs uppercase tracking-wider text-steel-400 transition-all hover:border-cyan-500 hover:text-ink-800"
              >
                {name}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
