import type { Metadata } from 'next';
import { site } from '@/data/site';

const configuredSiteUrl = process.env.SITE_URL?.trim();
const portfolioCover = {
  src: '/og-portfolio-v2.jpg',
  width: 1200,
  height: 630,
  alt: 'Nome Edy Gomes e retrato em preto e branco sobre um fundo claro com linhas topográficas.',
};

function parseSiteUrl(value: string | undefined): URL | undefined {
  if (!value) return undefined;

  const parsed = new URL(value);
  if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') {
    throw new Error('SITE_URL precisa usar http:// ou https://.');
  }

  return new URL(parsed.toString().replace(/\/$/, ''));
}

export const siteUrl = parseSiteUrl(configuredSiteUrl);

export function absoluteSiteUrl(pathname: string): string | undefined {
  return siteUrl ? new URL(pathname, siteUrl).toString() : undefined;
}

export function pageSocialMetadata(
  pathname: string,
  title: string,
  description: string,
  image: { src: string; width: number; height: number; alt: string } = portfolioCover,
): Pick<Metadata, 'alternates' | 'openGraph' | 'twitter'> {
  const url = absoluteSiteUrl(pathname);
  const imageUrl = absoluteSiteUrl(image.src);
  const images = imageUrl ? [{ url: imageUrl, width: image.width, height: image.height, alt: image.alt }] : undefined;

  return {
    alternates: url ? { canonical: url } : undefined,
    openGraph: {
      title,
      description,
      type: 'website',
      siteName: site.title,
      locale: 'pt_BR',
      url,
      images,
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: imageUrl ? [{ url: imageUrl, alt: image.alt }] : undefined,
    },
  };
}
