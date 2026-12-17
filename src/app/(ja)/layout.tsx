import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import '../../styles/global.css';
import RootHtml from '../../components/RootHtml';
import { siteUrl } from '../../data/profile';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  // Google Search Console ownership check for the https://reo-kambayashi.github.io/ property; keep it after verification.
  verification: { google: 'u7DNcmCKELmvKnvw38fRJWi70qdc5cP94KUfeYCfvuo' },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return <RootHtml lang="ja">{children}</RootHtml>;
}
