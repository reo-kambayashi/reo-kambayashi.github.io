import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import '../../styles/global.css';
import RootHtml from '../../components/RootHtml';
import { siteUrl } from '../../data/profile';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return <RootHtml lang="en">{children}</RootHtml>;
}
