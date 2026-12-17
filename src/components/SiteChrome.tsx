import type { ReactNode } from 'react';
import {
  layoutContent,
  resolveLocalizedText,
  sectionLinks,
  type Locale,
} from '../data/profile';
import SectionNavEffect from './SectionNavEffect';
import ScrollFadeEffect from './ScrollFadeEffect';

type Props = {
  locale: Locale;
  children: ReactNode;
};

export default function SiteChrome({ locale, children }: Props) {
  const localizedSectionLinks = sectionLinks.map((link) => ({
    ...link,
    label: resolveLocalizedText(link.label, locale),
  }));
  const navAriaLabel = resolveLocalizedText(layoutContent.navAriaLabel, locale);
  const languageSwitcherLabel = resolveLocalizedText(layoutContent.languageSwitcherLabel, locale);
  const japaneseLabel = resolveLocalizedText(layoutContent.japaneseLabel, locale);
  const englishLabel = resolveLocalizedText(layoutContent.englishLabel, locale);
  const japanesePath = '/';
  const englishPath = '/en';

  return (
    <>
      <div className="wrap">
        <div className="site-nav-shell">
          <div className="language-switcher" role="group" aria-label={languageSwitcherLabel}>
            <div className="language-switcher-inner">
              {locale === 'ja' ? (
                <>
                  <span className="language-link is-current" lang="ja" aria-current="page">
                    {japaneseLabel}
                  </span>
                  <span className="language-divider" aria-hidden="true">
                    /
                  </span>
                  <a className="language-link" href={englishPath} lang="en">
                    {englishLabel}
                  </a>
                </>
              ) : (
                <>
                  <a className="language-link" href={japanesePath} lang="ja">
                    {japaneseLabel}
                  </a>
                  <span className="language-divider" aria-hidden="true">
                    /
                  </span>
                  <span className="language-link is-current" lang="en" aria-current="page">
                    {englishLabel}
                  </span>
                </>
              )}
            </div>
          </div>
          <nav className="site-nav" aria-label={navAriaLabel}>
            <ul className="nav-list">
              {localizedSectionLinks.map((link, index) => (
                <li className="nav-item" key={link.href}>
                  <a
                    href={link.href}
                    className={['nav-link', index === 0 && 'is-active'].filter(Boolean).join(' ')}
                    aria-current={index === 0 ? 'location' : undefined}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
        <main>{children}</main>
      </div>
      <SectionNavEffect />
      <ScrollFadeEffect />
    </>
  );
}
