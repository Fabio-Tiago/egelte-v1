# Integração do Blog com n8n + LLMs

Este documento descreve as três opções de arquitetura para o blog automatizado
da Egelte. Escolha **uma** antes de avançarmos para implementação.

---

## Opção A — MDX no repositório (mais simples)

**Como funciona:** cada post é um arquivo `.mdx` em `content/blog/`. O n8n
gera o conteúdo via LLM e abre um Pull Request no GitHub via API. Você revisa
e faz merge.

**Prós:**
- Zero dependência externa, zero custo recorrente
- Posts versionados no Git (histórico, blame, rollback)
- Performance máxima (Static Site Generation)
- Review humano natural via PR

**Contras:**
- Cada post requer um redeploy (~2min na Vercel; pode ser automatizado)
- Edição requer commit (n8n pode fazer isso, ou painel admin custom)
- Mais fricção para edições rápidas pós-publicação

**Stack adicional:** `next-mdx-remote` ou `contentlayer`, `gray-matter`,
`@tailwindcss/typography`

**Workflow n8n:**
1. Trigger (cron, webhook, ou manual)
2. LLM gera post (system prompt com tom de voz Egelte + assunto)
3. Validação básica (tamanho, estrutura)
4. GitHub API → cria branch + commit do `.mdx` + abre PR
5. Notificação no Slack/Email

---

## Opção B — Supabase / Postgres (recomendado se quer agilidade)

**Como funciona:** posts ficam em uma tabela. O n8n insere registros via
API REST do Supabase. O Next.js busca e renderiza em runtime (com revalidate
de 60s, por exemplo).

**Prós:**
- Publicação **instantânea** (sem rebuild)
- Edição direta no painel do Supabase (ou painel admin que construímos)
- Bom equilíbrio entre simplicidade e flexibilidade
- Custo zero até 500MB de dados (free tier generoso)
- Suporta busca, paginação, filtros server-side

**Contras:**
- Mais um serviço para gerenciar
- Conteúdo não versionado (Git) — embora Supabase faça backup

**Stack adicional:** `@supabase/supabase-js`, schema com tabelas `posts`,
`categories`, `authors`

**Schema sugerido:**
```sql
create table posts (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  title_pt text not null,
  title_en text,
  title_es text,
  content_pt text not null,
  content_en text,
  content_es text,
  excerpt_pt text,
  excerpt_en text,
  excerpt_es text,
  category text,
  cover_url text,
  author text,
  published_at timestamptz,
  created_at timestamptz default now()
);
```

**Workflow n8n:**
1. Trigger
2. LLM gera post nos 3 idiomas
3. Inserção via `POST /rest/v1/posts` (Supabase)
4. (Opcional) Webhook para revalidate da página `/blog` no Next.js

---

## Opção C — CMS Headless (Sanity/Strapi/Payload)

**Como funciona:** CMS dedicado armazena os posts. n8n insere via API do CMS.
Next.js consome via SDK do CMS.

**Prós:**
- UX de edição profissional pra equipe não-técnica
- Versionamento de conteúdo, preview, scheduling
- Image CDN/transforms embutido (no Sanity)

**Contras:**
- Setup mais complexo
- Custos podem escalar (Sanity Free → US$ 99/mês quando passa)
- Overengineering se o blog tiver poucos editores

**Recomendado se:** a equipe da Egelte vai ter pelo menos 2 editores humanos
mexendo regularmente.

---

## Endpoint sugerido para o n8n (qualquer opção)

Independente da opção, criamos um endpoint `/api/blog/ingest` que:
- Autentica via `Authorization: Bearer ${N8N_WEBHOOK_SECRET}`
- Valida payload com Zod
- Faz a operação (commit no Git, insert no Supabase, ou create no CMS)
- Dispara revalidate das rotas afetadas

---

## Recomendação

**Para começar**: Opção B (Supabase) — equilíbrio ótimo entre velocidade,
custo e flexibilidade. Migrar para A ou C depois é simples.

Aguardo sua decisão.
