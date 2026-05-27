import { setRequestLocale } from 'next-intl/server';
import { Hero } from '@/components/home/Hero';
import { Stats } from '@/components/home/Stats';
import { Segments } from '@/components/home/Segments';
import { About } from '@/components/home/About';
import { ClientsBar } from '@/components/home/ClientsBar';
import { BlogTeaser } from '@/components/home/BlogTeaser';
import { CTABand } from '@/components/home/CTABand';

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <>
      <Hero />
      <Stats />
      <Segments />
      <About />
      <ClientsBar />
      <BlogTeaser />
      <CTABand />
    </>
  );
}
