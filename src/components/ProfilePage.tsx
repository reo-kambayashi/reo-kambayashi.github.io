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
} from '../data/profile';
import type { Locale } from '../data/types';

type Props = {
  locale: Locale;
};

export default function ProfilePage({ locale }: Props) {
  return (
    <SiteChrome locale={locale}>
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
