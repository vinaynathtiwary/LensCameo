import Link from 'next/link';
import {
  ArrowUpRight,
  MessagesSquare,
  CalendarCheck,
  Clapperboard,
  ScanEye,
  GalleryHorizontalEnd,
} from 'lucide-react';
import { siteConfig } from '@/data/siteConfig';
const icons = [
  MessagesSquare,
  CalendarCheck,
  Clapperboard,
  ScanEye,
  GalleryHorizontalEnd,
];
export default function Booking() {
  return (
    <section className="booking wrap" aria-labelledby="booking-title">
      <div className="booking-lead">
        <div className="eyebrow">The process</div>
        <h2 id="booking-title">
          How booking <em>works</em>
        </h2>
        <Link href="/contact" className="cta">
          Check your date <ArrowUpRight size={18} />
        </Link>
      </div>
      <ol>
        {siteConfig.howWeWork.map((step, i) => {
          const Icon = icons[i];
          return (
            <li key={step.stepNumber}>
              <span className="cue">
                <Icon size={20} strokeWidth={1.6} />
              </span>
              <div>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </div>
              <span className="step-id" aria-hidden="true">
                {step.stepNumber}
              </span>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
