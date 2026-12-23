import { Breadcrumbs } from '@/components/SearchContent';
import { buildPageMetadata } from '@/lib/seo';
import { mainPages } from '@/data/pages';
import ContactWorkspace from '@/components/ContactWorkspace';
import { Contacts } from '@/components/Studio';

export const metadata = buildPageMetadata(mainPages.contact);
export default function Contact() {
  return (
    <section className="wrap split">
      <div>
        <Breadcrumbs path="/contact" name="Contact" />
        <div className="eyebrow">Contact</div>
        <h1>Let’s talk</h1>
        <p>
          Tell us what you’re planning. You can review your enquiry in WhatsApp
          before sending it.
        </p>
        <Contacts />
      </div>
      <ContactWorkspace />
    </section>
  );
}
