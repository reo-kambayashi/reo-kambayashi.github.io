import './EducationSection.css';
import {
  educationSectionContent,
  resolveLocalizedText,
  workHistory,
  type Education,
  type Locale,
  type LocalizedText,
} from '../../data/profile';

type Props = {
  locale: Locale;
  educationHistory: Education[];
};

type TimelineEntry = {
  period: LocalizedText;
  title: LocalizedText;
  notes: LocalizedText[];
};

function Timeline({ locale, entries }: { locale: Locale; entries: TimelineEntry[] }) {
  // Data is newest first; the timeline reads oldest to newest and highlights the last item.
  return (
    <ol className="timeline">
      {[...entries].reverse().map((entry, index) => (
        <li key={index} className="timeline-item" data-animate-item>
          <div className="timeline-marker" aria-hidden="true">
            <span className="timeline-dot"></span>
          </div>
          <div className="timeline-body">
            <time className="timeline-period">{resolveLocalizedText(entry.period, locale)}</time>
            <p className="timeline-desc">{resolveLocalizedText(entry.title, locale)}</p>
            {entry.notes.map((note, noteIndex) => (
              <p key={noteIndex} className="timeline-note">
                {resolveLocalizedText(note, locale)}
              </p>
            ))}
          </div>
        </li>
      ))}
    </ol>
  );
}

export default function EducationSection({ locale, educationHistory }: Props) {
  const heading = resolveLocalizedText(educationSectionContent.heading, locale);
  const educationEntries = educationHistory.map((history) => ({
    period: history.period,
    title: history.description,
    notes: [],
  }));
  const workEntries = workHistory.map((work) => ({
    period: work.period,
    title: work.organization,
    notes: [work.role, work.description].filter((note) => note !== undefined),
  }));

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
      <div className="timeline-group">
        <h3 className="timeline-heading">
          {resolveLocalizedText(educationSectionContent.educationHeading, locale)}
        </h3>
        <Timeline locale={locale} entries={educationEntries} />
      </div>
      {workEntries.length > 0 && (
        <div className="timeline-group">
          <h3 className="timeline-heading">
            {resolveLocalizedText(educationSectionContent.workHeading, locale)}
          </h3>
          <Timeline locale={locale} entries={workEntries} />
        </div>
      )}
    </section>
  );
}
