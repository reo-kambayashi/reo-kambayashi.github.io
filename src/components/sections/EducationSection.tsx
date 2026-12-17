import './EducationSection.css';
import {
  educationSectionContent,
  resolveLocalizedText,
  type Education,
  type Locale,
} from '../../data/profile';

type Props = {
  locale: Locale;
  educationHistory: Education[];
};

export default function EducationSection({ locale, educationHistory }: Props) {
  const timelineItems = [...educationHistory].reverse();
  const heading = resolveLocalizedText(educationSectionContent.heading, locale);

  return (
    <section
      id="education"
      className="scroll-fade"
      aria-labelledby="education-heading"
      data-animate="fade-up"
      data-animate-stagger="90"
      data-animate-translate-y="14px"
      data-animate-duration="420ms"
    >
      <div className="section-header section-header--rule">
        <h2 id="education-heading">{heading}</h2>
        <div className="section-rule" aria-hidden="true"></div>
      </div>
      <ol className="timeline">
        {timelineItems.map((history, index) => (
          <li key={index} className="timeline-item" data-animate-item>
            <div className="timeline-marker" aria-hidden="true">
              <span className="timeline-dot"></span>
            </div>
            <div className="timeline-body">
              <time className="timeline-period">{resolveLocalizedText(history.period, locale)}</time>
              <p className="timeline-desc">{resolveLocalizedText(history.description, locale)}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
