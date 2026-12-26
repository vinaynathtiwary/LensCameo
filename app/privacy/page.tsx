import { Breadcrumbs } from '@/components/SearchContent';
import { mainPages } from '@/data/pages';
import { buildPageMetadata } from '@/lib/seo';
import { contactConfig } from '@/data/contact';
export const metadata = buildPageMetadata(mainPages.privacy);
export default function Page() {
  return (
    <section className="wrap reading">
      <Breadcrumbs path="/privacy" name="Privacy" />
      <h1>Privacy & enquiries</h1>
      <h2>What you enter</h2>
      <p>
        The enquiry form asks for your shoot type and coverage. Name, phone, date, location and extra details are optional. These details help LensCameo
        discuss your shoot and check availability.
      </p>
      <h2>What happens when you continue</h2>
      <p>
        The form creates a WhatsApp link with your answers encoded in its URL. Opening the
        link passes those details to WhatsApp and may leave them in your browser
        history. The form does not submit a separate copy to this website’s
        server.
      </p>
      <p>
        You can edit the draft before sending it to LensCameo. Leave out
        sensitive information, payment details and private addresses.
      </p>
      <h2>External services</h2>
      <p>
        When you open a social link, use WhatsApp or play an embedded film, the
        external provider handles your visit under its own privacy policy. Email
        links open your email app.
      </p>
      <h2>Questions about your information</h2>
      <p>
        For questions about an enquiry, including requests to correct or remove
        details you shared or images of you on this site, email{' '}
        <a href={'mailto:' + contactConfig.email}>{contactConfig.email}</a>.
      </p>
    </section>
  );
}
