import Link from 'next/link';
import Image from 'next/image';
import { Instagram, Facebook, Linkedin, Mail, Youtube } from 'lucide-react';
import { contactConfig as c } from '@/data/contact';
export const links = {
  WhatsApp: 'https://wa.me/' + c.whatsapp,
  Email: 'mailto:' + c.email,
  Instagram: c.instagramUrl,
  Facebook: 'https://www.facebook.com/profile.php?id=61598141330613',
  LinkedIn: 'https://www.linkedin.com/company/lenscameo',
  YouTube: 'https://www.youtube.com/@LensCameo',
};
export function Brand({ full = false }: { full?: boolean }) {
  if (full) {
    return (
      <Link href="/" className="full-logo">
        <Image
          src="/LensCameo-Studio.svg"
          width={160}
          height={160}
          alt="LensCameo Motion Production"
        />
      </Link>
    );
  }
  return (
    <Link className="brand" href="/">
      <span className="brand-mark">
        <Image
          src="/LensCameo-Studio.svg"
          alt=""
          width={100}
          height={100}
          loading="eager"
        />
      </span>
      <span>
        LensCameo<small>Motion Production</small>
      </span>
    </Link>
  );
}
export function WhatsAppIcon({ size = 21 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      aria-hidden="true"
    >
      <path d="M3.6 17.3a10 10 0 1 1 3.3 3.2L2 22z" />
      <path
        fill="currentColor"
        stroke="none"
        d="M8 6.5q-3 2.2 1.6 7.3t7.8 2.6q1-1.8.3-2.2l-3-1.4-1.4 1.6q-2.5-1-3.7-3.7L11 9.2 9.7 6.5Z"
      />
    </svg>
  );
}
const icons = {
  Instagram,
  Facebook,
  LinkedIn: Linkedin,
  YouTube: Youtube,
  Email: Mail,
  WhatsApp: WhatsAppIcon,
};
export function Contacts() {
  return (
    <div className="contacts">
      {(Object.keys(icons) as (keyof typeof icons)[]).map((label) => {
        const Icon = icons[label];
        return (
          <a key={label} href={links[label]} aria-label={label} title={label}>
            <Icon aria-hidden="true" size={20} />
          </a>
        );
      })}
    </div>
  );
}
export function Chat() {
  return (
    <a className="cta" href={links.WhatsApp}>
      <WhatsAppIcon />
      Enquire on WhatsApp
    </a>
  );
}
