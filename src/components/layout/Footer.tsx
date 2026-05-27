import Image from 'next/image';
import { Link } from '@/i18n/routing';
import { useTranslations } from 'next-intl';
import { Mail, Phone, MapPin, Linkedin, Instagram, Youtube } from 'lucide-react';

export function Footer() {
  const t = useTranslations('Footer');
  const nav = useTranslations('Nav');
  const year = new Date().getFullYear();

  return (
    <footer className="bg-ink-950 text-steel-300">
      {/* Top technical grid pattern */}
      <div className="h-px w-full bg-gradient-to-r from-transparent via-cyan-500/40 to-transparent" />

      <div className="container-egelte py-16 lg:py-20">
        <div className="grid grid-cols-2 gap-10 md:grid-cols-12 lg:gap-14">
          {/* Brand */}
          <div className="col-span-2 md:col-span-5">
            <Image
              src="/logo-egelte.webp"
              alt="Egelte"
              width={160}
              height={32}
              className="mb-6 h-8 w-auto brightness-0 invert"
            />
            <p className="mb-8 max-w-sm text-sm leading-relaxed text-steel-400">
              {t('tagline')}
            </p>
            <div className="space-y-3 text-sm">
              <a
                href="mailto:contato@egelte.com.br"
                className="group flex items-center gap-3 text-steel-300 transition-colors hover:text-cyan-400"
              >
                <Mail className="h-4 w-4 text-cyan-500" strokeWidth={1.75} />
                contato@egelte.com.br
              </a>
              <a
                href="tel:+5500000000000"
                className="group flex items-center gap-3 text-steel-300 transition-colors hover:text-cyan-400"
              >
                <Phone className="h-4 w-4 text-cyan-500" strokeWidth={1.75} />
                +55 (XX) XXXX-XXXX
              </a>
              <div className="flex items-start gap-3 text-steel-400">
                <MapPin
                  className="mt-0.5 h-4 w-4 flex-shrink-0 text-cyan-500"
                  strokeWidth={1.75}
                />
                <span>Endereço da matriz Egelte Engenharia</span>
              </div>
            </div>
          </div>

          {/* Links Empresa */}
          <div className="md:col-span-2">
            <h4 className="mb-5 font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-cyan-500">
              {t('company')}
            </h4>
            <ul className="space-y-3 text-sm">
              <li>
                <Link href="/quem-somos" className="hover:text-cyan-400 transition-colors">
                  {nav('about')}
                </Link>
              </li>
              <li>
                <Link href="/atuacao" className="hover:text-cyan-400 transition-colors">
                  {nav('expertise')}
                </Link>
              </li>
              <li>
                <Link href="/blog" className="hover:text-cyan-400 transition-colors">
                  {nav('blog')}
                </Link>
              </li>
              <li>
                <Link
                  href="/trabalhe-conosco"
                  className="hover:text-cyan-400 transition-colors"
                >
                  {nav('careers')}
                </Link>
              </li>
            </ul>
          </div>

          {/* Links Projetos */}
          <div className="md:col-span-2">
            <h4 className="mb-5 font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-cyan-500">
              {t('projects')}
            </h4>
            <ul className="space-y-3 text-sm">
              <li>
                <Link href="/obras" className="hover:text-cyan-400 transition-colors">
                  {nav('projects')}
                </Link>
              </li>
              <li>
                <Link href="/clientes" className="hover:text-cyan-400 transition-colors">
                  {nav('clients')}
                </Link>
              </li>
              <li>
                <Link
                  href="/fornecedores"
                  className="hover:text-cyan-400 transition-colors"
                >
                  {nav('suppliers')}
                </Link>
              </li>
              <li>
                <Link href="/orcamento" className="hover:text-cyan-400 transition-colors">
                  {nav('quote')}
                </Link>
              </li>
            </ul>
          </div>

          {/* Links Contato */}
          <div className="md:col-span-3">
            <h4 className="mb-5 font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-cyan-500">
              {t('contact')}
            </h4>
            <ul className="space-y-3 text-sm">
              <li>
                <Link href="/contato" className="hover:text-cyan-400 transition-colors">
                  {nav('contact')}
                </Link>
              </li>
              <li>
                <a
                  href="https://portal.office.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-cyan-400 transition-colors"
                >
                  {nav('intranet')}
                </a>
              </li>
            </ul>
            <div className="mt-6 flex gap-3">
              <a
                href="#"
                aria-label="LinkedIn"
                className="flex h-9 w-9 items-center justify-center border border-steel-700 transition-all hover:border-cyan-500 hover:text-cyan-400"
              >
                <Linkedin className="h-4 w-4" strokeWidth={1.75} />
              </a>
              <a
                href="#"
                aria-label="Instagram"
                className="flex h-9 w-9 items-center justify-center border border-steel-700 transition-all hover:border-cyan-500 hover:text-cyan-400"
              >
                <Instagram className="h-4 w-4" strokeWidth={1.75} />
              </a>
              <a
                href="#"
                aria-label="YouTube"
                className="flex h-9 w-9 items-center justify-center border border-steel-700 transition-all hover:border-cyan-500 hover:text-cyan-400"
              >
                <Youtube className="h-4 w-4" strokeWidth={1.75} />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom strip */}
      <div className="border-t border-ink-800">
        <div className="container-egelte flex flex-col items-start justify-between gap-3 py-6 text-xs text-steel-500 md:flex-row md:items-center">
          <p>
            © {year} Egelte Engenharia. {t('rights')}
          </p>
          <p className="font-mono uppercase tracking-[0.18em]">
            CNPJ XX.XXX.XXX/0001-XX
          </p>
        </div>
      </div>
    </footer>
  );
}
