import createMiddleware from 'next-intl/middleware';
import { routing } from './i18n/routing';

export default createMiddleware(routing);

export const config = {
  // Match em todas as rotas exceto api, _next, _vercel e arquivos com extensão
  matcher: ['/((?!api|_next|_vercel|.*\\..*).*)'],
};
