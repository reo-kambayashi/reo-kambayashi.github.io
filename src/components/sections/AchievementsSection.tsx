import './AchievementsSection.css';
// Certificate styles (.award-certificate*) are shared with the awards section.
import './AwardsSection.css';
import aieLogo from '../../assets/AIE_logo.png';
import kaggleBiohubCertificate from '../../assets/Kaggle_Biohub_certificate.png';
import kagglePtcgCertificate from '../../assets/Kaggle_PTCG_certificate.png';
import {
  achievementSectionContent,
  resolveLocalizedText,
  type Achievement,
  type Locale,
} from '../../data/profile';
import { assetSrc } from '../../lib/asset-src';

type Props = {
  locale: Locale;
  achievements: Achievement[];
};

export default function AchievementsSection({ locale, achievements }: Props) {
  const logoImages = {
    aie: aieLogo,
  };
  const certificateImages = {
    kaggleBiohub: kaggleBiohubCertificate,
    kagglePtcg: kagglePtcgCertificate,
  };
  const heading =resolveLocalizedText(achievementSectionContent.heading, locale);
  const emptyMessage = resolveLocalizedText(achievementSectionContent.empty, locale);

  return (
    <section
      id="achievements"
      className="scroll-fade"
      aria-labelledby="achievements-heading"
      data-animate="fade-up"
      data-animate-stagger="90"
      data-animate-translate-y="14px"
      data-animate-duration="420ms"
    >
      <div className="section-header section-header--rule">
        <h2 id="achievements-heading">{heading}</h2>
        <div className="section-rule" aria-hidden="true"></div>
      </div>
      <div className="achievement-list">
        {achievements.length > 0 ? (
          achievements.map((achievement, index) => {
            const logo = achievement.logoImage ? logoImages[achievement.logoImage] : undefined;
            const certificate = achievement.certificateImage
              ? certificateImages[achievement.certificateImage]
              : undefined;
            const logoAltText = achievement.logoAlt
              ? resolveLocalizedText(achievement.logoAlt, locale)
              : '';
            return (
              <article key={index} className="achievement-item" data-animate-item>
                <div className="achievement-body">
                  <h3 className="achievement-title">
                    {achievement.href ? (
                      <a href={achievement.href} target="_blank" rel="noopener noreferrer" className="achievement-link">
                        {resolveLocalizedText(achievement.title, locale)}
                      </a>
                    ) : (
                      resolveLocalizedText(achievement.title, locale)
                    )}
                  </h3>
                  {achievement.period && (
                    <p className="achievement-detail">
                      {resolveLocalizedText(achievement.period, locale)}
                    </p>
                  )}
                  {achievement.detail && (
                    <p className="achievement-detail achievement-detail--accent">
                      {resolveLocalizedText(achievement.detail, locale)}
                    </p>
                  )}
                </div>
                {certificate && (
                  <div className="award-certificate">
                    <img
                      src={assetSrc(certificate)}
                      alt={
                        achievement.certificateAlt
                          ? resolveLocalizedText(achievement.certificateAlt, locale)
                          : ''
                      }
                      width={144}
                      className="award-certificate-image"
                    />
                  </div>
                )}
                {logo && (
                  <div className="achievement-logo">
                    <img
                      src={assetSrc(logo)}
                      alt={logoAltText}
                      width={176}
                      className="achievement-logo-image"
                    />
                  </div>
                )}
              </article>
            );
          })
        ) : (
          <p className="achievement-empty">{emptyMessage}</p>
        )}
      </div>
    </section>
  );
}
