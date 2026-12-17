import { Fragment } from 'react';
import './PublicationsSection.css';
import {
  fallbackLang,
  otherPresentations,
  publicationSectionContent,
  resolveLocalizedText,
  type Locale,
  type Publication,
} from '../../data/profile';

type Props = {
  locale: Locale;
  publications: Publication[];
  selfName?: string;
};

export default function PublicationsSection({ locale, publications, selfName }: Props) {
  const heading = resolveLocalizedText(publicationSectionContent.heading, locale);
  const emptyMessage = resolveLocalizedText(publicationSectionContent.empty, locale);
  const authorSeparator = resolveLocalizedText(publicationSectionContent.authorSeparator, locale);

  const otherHeading = resolveLocalizedText(publicationSectionContent.otherHeading, locale);

  const renderItems = (list: Publication[], Title: 'h3' | 'h4' = 'h3') =>
    list.map((pub, pubIndex) => (
      <article className="publication-item" data-animate-item key={pubIndex}>
        <Title className="pub-title" lang={fallbackLang(pub.title, locale)}>{resolveLocalizedText(pub.title, locale)}</Title>
        <p className="pub-authors">
          {pub.authors.map((author, index) => (
            <Fragment key={index}>
              {index > 0 && authorSeparator}
              {selfName && author === selfName ? <strong>{author}</strong> : author}
            </Fragment>
          ))}
        </p>
        <p className="pub-meta">
          <span className="pub-venue" lang={fallbackLang(pub.venue, locale)}>{resolveLocalizedText(pub.venue, locale)}</span>
          {pub.type && (
            <span className="pub-type" lang={fallbackLang(pub.type, locale)}>
              {resolveLocalizedText(pub.type, locale)}
            </span>
          )}
        </p>
        {pub.note && (
          <p className="pub-note" lang={fallbackLang(pub.note, locale)}>
            {resolveLocalizedText(pub.note, locale)}
          </p>
        )}
        {pub.links && pub.links.length > 0 && (
          <ul className="pub-links">
            {pub.links.map((link, linkIndex) => (
              <li key={linkIndex}>
                <a
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  lang={fallbackLang(link.label, locale)}
                >
                  {resolveLocalizedText(link.label, locale)}
                </a>
              </li>
            ))}
          </ul>
        )}
      </article>
    ));

  return (
    <section
      id="research"
      className="scroll-fade"
      aria-labelledby="research-heading"
      data-animate="fade-up"
      data-animate-stagger="80"
      data-animate-translate-y="10px"
      data-animate-duration="420ms"
    >
      <div className="section-header section-header--rule">
        <h2 id="research-heading">{heading}</h2>
        <div className="section-rule" aria-hidden="true"></div>
      </div>
      <div className="publication-list">
        {publications.length > 0 ? (
          renderItems(publications)
        ) : (
          <p className="pub-empty">{emptyMessage}</p>
        )}
      </div>
      <div className="publication-group">
        <h3 className="pub-subheading">{otherHeading}</h3>
        <div className="publication-list">{renderItems(otherPresentations, 'h4')}</div>
      </div>
    </section>
  );
}
