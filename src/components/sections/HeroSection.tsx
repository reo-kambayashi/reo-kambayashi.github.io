import logo from '../../assets/logo-desktop-dark+.svg';
import { resolveLocalizedText, type Locale, type ProfileSummary } from '../../data/profile';
import { assetSrc } from '../../lib/asset-src';
import './HeroSection.css';

type Props = {
  locale: Locale;
  profileSummary: ProfileSummary;
};

export default function HeroSection({ locale, profileSummary }: Props) {
  const name = resolveLocalizedText(profileSummary.name, locale);
  const heroLogoAlt = resolveLocalizedText(profileSummary.heroLogoAlt, locale);
  const affiliationValue = resolveLocalizedText(profileSummary.affiliationValue, locale);
  const researchAreaValue = resolveLocalizedText(profileSummary.researchAreaValue, locale);

  return (
    <section id="top" className="hero" aria-labelledby="hero-name">
      <div
        className="hero-inner scroll-fade"
        data-animate="fade-up"
        data-animate-translate-y="12px"
        data-animate-duration="480ms"
        data-animate-stagger="100"
      >
        <div className="hero-eyebrow" data-animate-item>
          <img src={assetSrc(logo)} alt={heroLogoAlt} className="hero-logo" width={34} height={31} />
          <span className="hero-kicker">{researchAreaValue}</span>
        </div>
        <h1 id="hero-name" className="hero-name" data-animate-item>
          {name}
        </h1>
        <p className="hero-affiliation" data-animate-item>
          {affiliationValue}
        </p>
      </div>
    </section>
  );
}
