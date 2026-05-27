# Egelte Engenharia — Website (Next.js 15)

Site institucional da **Egelte Engenharia** construído com Next.js 15 (App Router),
TypeScript, Tailwind CSS e next-intl (PT/EN/ES).

## ✅ Fase 1 entregue

- Estrutura Next.js 15 com App Router + Server Components
- TypeScript estrito + paths `@/*`
- Tailwind CSS com **paleta oficial** da Egelte como tokens
- **Trilíngue** PT (default), EN e ES com rotas localizadas
- Header com menu desktop/mobile + Language Switcher
- Footer institucional
- WhatsApp flutuante (com mensagens por idioma)
- Home page completa com 7 seções
- Scaffold de todas as páginas internas (placeholder bonito)
- Blog: index com mock + rota dinâmica `/blog/[slug]`
- SEO básico (metadata, OpenGraph, Twitter cards, hreflang)

## 🚧 Fases seguintes (próximas iterações)

- [ ] Página **Quem Somos** detalhada + Relatório de Transparência
- [ ] Página **Atuação** com detalhamento dos 7 segmentos
- [ ] Página **Obras** com filtros, modal e Time-Lapse
- [ ] Página **Clientes** com grid + cases
- [ ] Página **Contato** com formulário real (server action + email)
- [ ] **Mapa interativo de obras** (Leaflet + dados geojson)
- [ ] **Trabalhe Conosco** com listagem de vagas + formulário
- [ ] **Fornecedores** com pré-cadastro
- [ ] **Calculadora de orçamento** interativa
- [ ] **Blog real**: integração MDX local OU CMS (Sanity/Strapi/Payload) OU Supabase
- [ ] Endpoint `/api/blog/ingest` para receber posts do n8n

---

## 🚀 Como rodar

### 1. Instalar dependências

```bash
npm install
# ou: pnpm install / yarn
```

### 2. Copiar variáveis de ambiente

```bash
cp .env.example .env.local
```

Edite `.env.local` com os valores reais (telefone WhatsApp, e-mail, etc).

### 3. Modo desenvolvimento

```bash
npm run dev
```

Abra <http://localhost:3000> (PT), <http://localhost:3000/en> ou
<http://localhost:3000/es>.

### 4. Build de produção

```bash
npm run build
npm run start
```

---

## 🎨 Sistema de design

### Paleta (Tailwind tokens)

| Token       | Hex      | Uso                       |
|-------------|----------|---------------------------|
| `ink-800`   | `#183d62`| Texto principal, fundo escuro |
| `ink-950`   | `#091a2c`| Headers, footer            |
| `cyan-500`  | `#00c6dc`| Destaque, links, accents   |
| `steel-200` | `#e5e5e5`| Bordas e divisores         |
| `steel-500` | `#9e9e9e`| Texto secundário           |
| `white`     | `#ffffff`| Fundo principal            |

### Tipografia

- **Display**: `Bricolage Grotesque` — usada em H1–H3 e números
- **Body**: `Inter Tight` — texto corrido
- **Mono**: `JetBrains Mono` — labels técnicos, códigos, números técnicos

Ambas vêm via `next/font/google` (otimizadas, self-hosted, sem layout shift).

### Componentes utilitários

- `.container-egelte` — wrapper centralizado max-7xl
- `.label-eyebrow` — micro-label técnico (ex: `/ Áreas de atuação`)
- `.h-display` — H tipo display (tracking apertado, line-height baixo)
- `.btn-primary` / `.btn-ghost-light` / `.btn-outline` — botões base

---

## 📁 Estrutura

```
egelte-site/
├── messages/                  # JSONs de tradução (pt, en, es)
├── public/                    # Logo, favicon, assets estáticos
├── src/
│   ├── app/
│   │   └── [locale]/          # Todas as páginas roteadas por idioma
│   │       ├── layout.tsx
│   │       ├── page.tsx       # Home
│   │       ├── blog/
│   │       │   ├── page.tsx
│   │       │   └── [slug]/page.tsx
│   │       └── ...(quem-somos, atuacao, obras, etc.)
│   ├── components/
│   │   ├── layout/            # Header, Footer, LanguageSwitcher, WhatsAppFloat
│   │   ├── home/              # Hero, Stats, Segments, About, ClientsBar, BlogTeaser, CTABand
│   │   ├── ui/                # UnderConstruction (compartilhado)
│   │   └── forms/             # (vazio por ora — formulários virão)
│   ├── i18n/
│   │   ├── routing.ts         # Locales, pathnames traduzidos
│   │   └── request.ts         # Carregamento de messages
│   ├── lib/
│   │   └── utils.ts           # cn() helper
│   └── middleware.ts          # Middleware de i18n
├── tailwind.config.ts
├── tsconfig.json
├── next.config.mjs
└── package.json
```

---

## 🌐 Internacionalização (next-intl)

Configurado em `src/i18n/routing.ts`:

- **Default**: PT (sem prefixo de URL)
- **EN**: `/en/...` com paths traduzidos (`/about`, `/projects`, etc.)
- **ES**: `/es/...` com paths traduzidos (`/sobre-nosotros`, `/areas`, etc.)

Para adicionar uma nova string traduzível:

1. Adicione a chave em todos os 3 arquivos (`messages/pt.json`, `en.json`, `es.json`)
2. Use `useTranslations('Namespace')` no client ou `getTranslations` no server

---

## 📦 Deploy

Recomendamos **Vercel** (criadora do Next.js):

1. Crie um repositório no GitHub e faça push do código
2. Conecte o repo na Vercel
3. Configure as variáveis de ambiente (mesmas do `.env.example`)
4. Deploy automático em cada push

Alternativas: Netlify, AWS Amplify, Cloudflare Pages, self-hosted (Docker).

---

## 📝 Próximos passos pra você (cliente)

Antes da Fase 2, precisamos:

1. ✏️ Texto institucional revisado (Quem Somos, missão, valores)
2. 📸 Fotos profissionais de obras (uma por segmento + hero)
3. 🏢 Logos dos clientes em alta resolução (PNG/SVG)
4. 📊 Números reais (qtd obras, m² construídos, colaboradores)
5. 📍 Endereço, telefones e e-mails para o footer
6. 🎯 Definir estratégia do blog: MDX commitado, Supabase, ou CMS headless?

---

Built with ❤ for Egelte Engenharia.
