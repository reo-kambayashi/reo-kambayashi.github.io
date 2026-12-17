import './ContactSection.css';
import {
  contactSectionContent,
  resolveLocalizedText,
  type Contact,
  type ContactIcon,
  type ContactIconKey,
  type Locale,
} from '../../data/profile';

type Props = {
  locale: Locale;
  contacts: Contact[];
  contactIcons: Record<ContactIconKey, ContactIcon>;
};

export default function ContactSection({ locale, contacts, contactIcons }: Props) {
  const heading = resolveLocalizedText(contactSectionContent.heading, locale);

  return (
    <section
      id="contact"
      className="scroll-fade"
      aria-labelledby="contact-heading"
      data-animate="fade-up"
      data-animate-stagger="90"
      data-animate-translate-y="14px"
      data-animate-duration="420ms"
    >
      <div className="section-header section-header--rule">
        <h2 id="contact-heading">{heading}</h2>
        <div className="section-rule" aria-hidden="true"></div>
      </div>
      <ul className="contact-list">
        {contacts.map((contact, index) => {
          const icon = contact.icon ? contactIcons[contact.icon] : undefined;
          const showLabel = contact.showLabel ?? true;
          return (
            <li className="contact-item" data-animate-item key={index}>
              <a
                className={`contact-link${showLabel ? '' : ' contact-link--compact'}`}
                href={contact.href}
                target={contact.newTab ? '_blank' : undefined}
                rel={contact.newTab ? 'noopener noreferrer' : undefined}
              >
                {icon && (
                  <span className="contact-icon" aria-hidden="true">
                    <svg viewBox="0 0 24 24" focusable="false">
                      {icon.type === 'fill' ? (
                        <path d={icon.d} fill="currentColor" />
                      ) : (
                        <path
                          d={icon.d}
                          fill="none"
                          stroke="currentColor"
                          strokeWidth={icon.strokeWidth}
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      )}
                    </svg>
                  </span>
                )}
                <span className={showLabel ? 'contact-label' : 'visually-hidden'}>
                  {resolveLocalizedText(contact.label, locale)}{' '}
                </span>
                <span className="contact-value">{contact.displayValue ?? contact.value}</span>
              </a>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
