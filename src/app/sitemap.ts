import type { MetadataRoute } from 'next';
import { siteUrl } from '../data/profile';
import { localePaths } from './profile-metadata';

export const dynamic = 'force-static';

const languages = {
  ja: siteUrl + localePaths.ja,
  en: siteUrl + localePaths.en,
};

export default function sitemap(): MetadataRoute.Sitemap {
  return Object.values(languages).map((url) => ({ url, alternates: { languages } }));
}
