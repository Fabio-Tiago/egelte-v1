import { setRequestLocale, getTranslations } from 'next-intl/server';
import { Link } from '@/i18n/routing';
import { ArrowUpRight } from 'lucide-react';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'Nav' });
  return { title: t('blog') };
}

// MOCK: Substituir por busca em banco/CMS quando o pipeline n8n estiver pronto
const mockPosts = [
  {
    slug: 'tendencias-armazens-graneleiros-2026',
    category: 'Armazenagem',
    title: 'Tendências em armazéns graneleiros para a safra 2026/27',
    excerpt:
      'Como projetar armazenagem moderna que combina capacidade, eficiência operacional e sustentabilidade no novo ciclo agrícola.',
    date: '15 Mai 2026',
    readTime: '8 min',
  },
  {
    slug: 'dimensionamento-terminais-retro-portuarios',
    category: 'Portuário',
    title: 'Como dimensionar terminais retro-portuários eficientes',
    excerpt:
      'Os principais parâmetros técnicos e operacionais para projetar terminais que escalam com o crescimento do volume movimentado.',
    date: '10 Mai 2026',
    readTime: '12 min',
  },
  {
    slug: 'infraestrutura-geracao-distribuida-agro',
    category: 'Energia',
    title: 'Infraestrutura para geração distribuída no agronegócio',
    excerpt:
      'O papel das obras civis na viabilização de plantas de geração energética acopladas a operações agroindustriais.',
    date: '02 Mai 2026',
    readTime: '6 min',
  },
];

const gradients = [
  'from-ink-800 via-ink-900 to-cyan-700',
  'from-ink-950 via-ink-800 to-ink-700',
  'from-cyan-600 via-ink-800 to-ink-950',
];

export default async function BlogPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <>
      {/* Hero */}
      <section className="border-b border-steel-200 bg-white">
        <div className="container-egelte py-24 lg:py-32">
          <p className="label-eyebrow mb-4">/ Blog & Insights</p>
          <h1 className="h-display max-w-3xl text-balance text-5xl font-medium text-ink-800 lg:text-6xl">
            Conhecimento técnico que constrói o agronegócio.
          </h1>
          <p className="mt-6 max-w-2xl text-balance text-lg text-steel-600">
            Artigos, análises e cases sobre engenharia industrial, armazenagem,
            portuário, energia e o futuro da infraestrutura no Brasil.
          </p>
        </div>
      </section>

      {/* Posts grid */}
      <section className="bg-steel-100/40 py-24">
        <div className="container-egelte">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {mockPosts.map((post, idx) => (
              <Link
                key={post.slug}
                href={`/blog/${post.slug}` as never}
                className="group flex flex-col bg-white transition-shadow hover:shadow-lg"
              >
                <div
                  className={`relative aspect-[16/10] overflow-hidden bg-gradient-to-br ${
                    gradients[idx % gradients.length]
                  }`}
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
                    {post.category}
                  </div>
                </div>

                <div className="flex flex-1 flex-col p-6">
                  <div className="mb-3 flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.18em] text-steel-500">
                    <span>{post.date}</span>
                    <span className="h-1 w-1 bg-steel-400" />
                    <span>{post.readTime}</span>
                  </div>
                  <h2 className="h-display mb-4 text-balance text-xl font-medium leading-tight text-ink-800 transition-colors group-hover:text-cyan-600">
                    {post.title}
                  </h2>
                  <p className="mb-6 flex-1 text-sm leading-relaxed text-steel-600">
                    {post.excerpt}
                  </p>
                  <div className="flex items-center gap-2 text-sm font-medium text-cyan-600">
                    Ler artigo
                    <ArrowUpRight className="h-4 w-4" strokeWidth={2} />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
