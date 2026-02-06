import { contact } from '../content';

type ActionProps = {
  className?: string;
  primaryClass?: string;
  secondaryClass?: string;
};

export function ConversionActions({
  className = '',
  primaryClass = '',
  secondaryClass = '',
}: ActionProps) {
  return (
    <div className={`flex flex-wrap gap-3 ${className}`.trim()}>
      <a
        href={`mailto:${contact.email}?subject=Free%20Diagnostic%20Request`}
        className={`inline-flex items-center justify-center rounded-full px-6 py-3 text-sm font-semibold transition hover:-translate-y-0.5 ${primaryClass}`.trim()}
      >
        Get Free Diagnostic
      </a>
      <a
        href={`tel:${contact.phone.replace(/\s+/g, '')}`}
        className={`inline-flex items-center justify-center rounded-full px-6 py-3 text-sm font-semibold transition hover:-translate-y-0.5 ${secondaryClass}`.trim()}
      >
        Book Consultation
      </a>
    </div>
  );
}

type ContactProps = {
  className?: string;
  itemClass?: string;
};

export function ContactStrip({ className = '', itemClass = '' }: ContactProps) {
  return (
    <div className={`flex flex-wrap gap-3 text-sm ${className}`.trim()}>
      <a className={itemClass} href={`mailto:${contact.email}`}>
        {contact.email}
      </a>
      <a className={itemClass} href={`tel:${contact.phone.replace(/\s+/g, '')}`}>
        {contact.phone}
      </a>
      <a className={itemClass} href={contact.telegramUrl} target="_blank" rel="noreferrer">
        Telegram {contact.telegram}
      </a>
      <a className={itemClass} href={contact.whatsappUrl} target="_blank" rel="noreferrer">
        WhatsApp
      </a>
    </div>
  );
}
