import './AboutSection.css';
import {
  resolveLocalizedText,
  type About,
  type Locale,
} from '../../data/profile';

type Props = {
  locale: Locale;
  about: About;
};

export default function AboutSection({ locale, about }: Props) {
  const heading = resolveLocalizedText(about.heading, locale);
  const description = resolveLocalizedText(about.description, locale);
  const membershipPrefix = resolveLocalizedText(about.membershipPrefix, locale);
  const membershipSuffix = resolveLocalizedText(about.membershipSuffix, locale);
  const aboutLeadText =
    locale === 'en' ? `${description} ${membershipPrefix}` : description;

  return (
    <section
      id="about"
      className="scroll-fade"
      aria-labelledby="about-heading"
      data-animate="fade-up"
      data-animate-translate-y="14px"
      data-animate-duration="420ms"
    >
      <div className="section-header section-header--rule">
        <h2 id="about-heading">{heading}</h2>
        <div className="section-rule" aria-hidden="true"></div>
      </div>
      <div className="section-body" data-animate-item>
        <p className="about-copy">
          {aboutLeadText}
          <a href={about.group.href} target="_blank" rel="noopener noreferrer">
            {about.group.name}
          </a>
          {membershipSuffix}
        </p>
      </div>
    </section>
  );
}
