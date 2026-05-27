import { setRequestLocale } from 'next-intl/server';
import { Link } from '@/i18n/routing';
import { ArrowLeft } from 'lucide-react';

export default async function PostPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  setRequestLocale(locale);

  // TODO: buscar post real por slug em banco/CMS quando o pipeline n8n estiver pronto.
  // Por ora, mostramos placeholder estruturado.

  return (
    <article className="bg-white">
      {/* Header */}
      <header className="border-b border-steel-200 bg-white">
        <div className="container-egelte py-20 lg:py-28">
          <Link
            href="/blog"
            className="mb-10 inline-flex items-center gap-2 text-sm font-medium text-steel-600 hover:text-cyan-600"
          >
            <ArrowLeft className="h-4 w-4" strokeWidth={2} />
            Todos os artigos
          </Link>

          <p className="label-eyebrow mb-4">/ Categoria do post</p>
          <h1 className="h-display max-w-4xl text-balance text-4xl font-medium text-ink-800 lg:text-6xl">
            Título do artigo: {slug}
          </h1>

          <div className="mt-8 flex flex-wrap items-center gap-4 font-mono text-[11px] uppercase tracking-[0.18em] text-steel-500">
            <span>Publicado em: data</span>
            <span className="h-1 w-1 bg-steel-400" />
            <span>Leitura: X min</span>
            <span className="h-1 w-1 bg-steel-400" />
            <span>Autor</span>
          </div>
        </div>
      </header>

      {/* Hero image placeholder */}
      <div className="bg-gradient-to-br from-ink-800 via-ink-900 to-cyan-700">
        <div className="container-egelte aspect-[21/9]" />
      </div>

      {/* Body */}
      <div className="container-egelte py-20 lg:py-28">
        <div className="mx-auto max-w-3xl space-y-6 text-lg leading-relaxed text-steel-700">
          <p>
            Este é um placeholder de post. O conteúdo real virá da pipeline
            n8n + LLMs assim que estiver implementada. Veja{' '}
            <code className="rounded bg-steel-100 px-1.5 py-0.5 font-mono text-sm text-ink-800">
              docs/BLOG_INTEGRATION.md
            </code>{' '}
            para os caminhos de integração propostos (MDX local, banco/Supabase
            ou Sanity).
          </p>
          <p>
            Você pode estilizar este componente com{' '}
            <code className="rounded bg-steel-100 px-1.5 py-0.5 font-mono text-sm text-ink-800">
              @tailwindcss/typography
            </code>{' '}
            (plugin{' '}
            <code className="rounded bg-steel-100 px-1.5 py-0.5 font-mono text-sm text-ink-800">
              prose
            </code>
            ) quando começarmos a renderizar Markdown/MDX real.
          </p>
        </div>
      </div>
    </article>
  );
}
