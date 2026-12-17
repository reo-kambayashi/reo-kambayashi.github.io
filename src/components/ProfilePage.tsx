import SiteChrome from './SiteChrome';
import HeroSection from './sections/HeroSection';
import AboutSection from './sections/AboutSection';
import PublicationsSection from './sections/PublicationsSection';
import AwardsSection from './sections/AwardsSection';
import AchievementsSection from './sections/AchievementsSection';
import EducationSection from './sections/EducationSection';
import ContactSection from './sections/ContactSection';
import {
  profileSummary,
  about,
  publications,
  awards,
  achievements,
  educationHistory,
  contacts,
  contactIcons,
  resolveLocalizedText,
  siteUrl,
} from '../data/profile';
import type { Locale } from '../data/types';
import { localePaths } from '../app/profile-metadata';

type Props = {
  locale: Locale;
};

// Google ProfilePage structured data: https://developers.google.com/search/docs/appearance/structured-data/profile-page
function profileJsonLd(locale: Locale) {
  const url = siteUrl + localePaths[locale];
  return {
    '@context': 'https://schema.org',
    '@type': 'ProfilePage',
    url,
    mainEntity: {
      '@type': 'Person',
      name: resolveLocalizedText(profileSummary.name, locale),
      alternateName: resolveLocalizedText(profileSummary.name, locale === 'ja' ? 'en' : 'ja'),
      url,
      affiliation: {
        '@type': 'CollegeOrUniversity',
        name: locale === 'ja' ? '東北大学' : 'Tohoku University',
      },
      sameAs: contacts.map((contact) => contact.href).filter((href) => href.startsWith('https://')),
    },
  };
}

export default function ProfilePage({ locale }: Props) {
  return (
    <SiteChrome locale={locale}>
      <script
        type="application/ld+json"
        // Escape "<" so profile text can never close the script tag (Next.js JSON-LD guide).
        dangerouslySetInnerHTML={{ __html: JSON.stringify(profileJsonLd(locale)).replace(/</g, '\\u003c') }}
      />
      <HeroSection locale={locale} profileSummary={profileSummary} />
      <AboutSection locale={locale} about={about} />
      <PublicationsSection
        locale={locale}
        publications={publications}
        selfName={profileSummary.selfName}
      />
      <AwardsSection locale={locale} awards={awards} />
      <AchievementsSection locale={locale} achievements={achievements} />
      <EducationSection locale={locale} educationHistory={educationHistory} />
      <ContactSection locale={locale} contacts={contacts} contactIcons={contactIcons} />
    </SiteChrome>
  );
}
