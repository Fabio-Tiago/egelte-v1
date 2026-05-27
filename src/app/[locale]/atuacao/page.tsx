import { setRequestLocale, getTranslations } from 'next-intl/server';
import { UnderConstruction } from '@/components/ui/UnderConstruction';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'Nav' });
  return { title: t('expertise') };
}

export default async function Page({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: 'Nav' });
  return <UnderConstruction pageTitle={t('expertise')} />;
}
