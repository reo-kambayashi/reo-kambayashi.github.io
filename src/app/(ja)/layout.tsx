import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import '../../styles/global.css';
import RootHtml from '../../components/RootHtml';

export const metadata: Metadata = {
  metadataBase: new URL('https://reo-kambayashi.github.io'),
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return <RootHtml lang="ja">{children}</RootHtml>;
}
