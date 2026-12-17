import type { Metadata } from 'next';
import { siteMeta, resolveLocalizedText } from '../data/profile';
import type { Locale } from '../data/types';

export function buildProfileMetadata(locale: Locale): Metadata {
  const title = resolveLocalizedText(siteMeta.title, locale);
  const description = resolveLocalizedText(siteMeta.description, locale);
  return {
    title,
    description,
    openGraph: {
      type: 'website',
      title,
      description,
    },
    twitter: {
      card: 'summary',
      title,
      description,
    },
  };
}
