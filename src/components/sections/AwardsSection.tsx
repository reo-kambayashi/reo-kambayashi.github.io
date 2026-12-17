import './AwardsSection.css';
import yansCertificate from '../../assets/YANS_certificate.png';
import ipsjCertificate from '../../assets/IPSJ_certificate.png';
import {
  awardSectionContent,
  fallbackLang,
  resolveLocalizedText,
  type Award,
  type Locale,
} from '../../data/profile';
import { assetSrc } from '../../lib/asset-src';

type Props = {
  locale: Locale;
  awards: Award[];
};

export default function AwardsSection({ locale, awards }: Props) {
  const certificateImages = {
    yans: yansCertificate,
    ipsj: ipsjCertificate,
  };
  const heading = resolveLocalizedText(awardSectionContent.heading, locale);
  const targetLabel = resolveLocalizedText(awardSectionContent.targetLabel, locale);
  const emptyMessage = resolveLocalizedText(awardSectionContent.empty, locale);
  const defaultCertificateAlt = resolveLocalizedText(awardSectionContent.defaultCertificateAlt, locale);

  return (
    <section
      id="awards"
      className="scroll-fade"
      aria-labelledby="awards-heading"
      data-animate="fade-up"
      data-animate-stagger="90"
      data-animate-translate-y="14px"
      data-animate-duration="420ms"
    >
      <div className="section-header section-header--rule">
        <h2 id="awards-heading">{heading}</h2>
        <div className="section-rule" aria-hidden="true"></div>
      </div>
      <div className="award-list">
        {awards.length > 0 ? (
          awards.map((award, index) => {
            const certificate =
              award.certificateImage ? certificateImages[award.certificateImage] : undefined;

            return (
              <article key={index} className="award-item" data-animate-item>
                <div className="award-body">
                  <h3 className="award-title" lang={fallbackLang(award.title, locale)}>{resolveLocalizedText(award.title, locale)}</h3>
                  {award.targetTitle && (
                    <p className="award-detail">
                      <span className="award-detail-label">{targetLabel}:</span>{' '}
                      <span lang={fallbackLang(award.targetTitle, locale)}>
                        {resolveLocalizedText(award.targetTitle, locale)}
                      </span>
                    </p>
                  )}
                  {award.result && (
                    <p
                      className="award-detail award-detail--result"
                      lang={fallbackLang(award.result, locale)}
                    >
                      {resolveLocalizedText(award.result, locale)}
                    </p>
                  )}
                </div>
                {certificate && (
                  <div className="certificate">
                    <img
                      src={assetSrc(certificate)}
                      alt={
                        award.certificateAlt
                          ? resolveLocalizedText(award.certificateAlt, locale)
                          : defaultCertificateAlt
                      }
                      width={144}
                      className="certificate-image"
                    />
                  </div>
                )}
              </article>
            );
          })
        ) : (
          <p className="award-empty">{emptyMessage}</p>
        )}
      </div>
    </section>
  );
}
