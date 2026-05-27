import { defineRouting } from 'next-intl/routing';
import { createNavigation } from 'next-intl/navigation';

export const routing = defineRouting({
  locales: ['pt', 'en', 'es'],
  defaultLocale: 'pt',
  localePrefix: 'as-needed',
  pathnames: {
    '/': '/',
    '/quem-somos': {
      pt: '/quem-somos',
      en: '/about',
      es: '/sobre-nosotros',
    },
    '/politicas': {
      pt: '/politicas',
      en: '/policies',
      es: '/politicas',
    },
    '/transparencia': {
      pt: '/transparencia',
      en: '/transparency',
      es: '/transparencia',
    },
    '/atuacao': {
      pt: '/atuacao',
      en: '/expertise',
      es: '/areas',
    },
    '/obras': {
      pt: '/obras',
      en: '/projects',
      es: '/obras',
    },
    '/clientes': {
      pt: '/clientes',
      en: '/clients',
      es: '/clientes',
    },
    '/blog': '/blog',
    '/contato': {
      pt: '/contato',
      en: '/contact',
      es: '/contacto',
    },
    '/trabalhe-conosco': {
      pt: '/trabalhe-conosco',
      en: '/careers',
      es: '/trabaja-con-nosotros',
    },
    '/fornecedores': {
      pt: '/fornecedores',
      en: '/suppliers',
      es: '/proveedores',
    },
    '/orcamento': {
      pt: '/orcamento',
      en: '/quote',
      es: '/presupuesto',
    },
  },
});

export type Locale = (typeof routing.locales)[number];

export const { Link, redirect, usePathname, useRouter, getPathname } =
  createNavigation(routing);
