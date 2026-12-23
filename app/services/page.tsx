import Services from '@/components/Services';
export const metadata = {
  title: 'Services',
  description:
    'Plan photography or film coverage for weddings, family events, automotive, documentary and brand shoots in Delhi NCR.',
};
export default function Page() {
  return (
    <section className="wrap">
      <h1>Our services</h1>
      <Services />
    </section>
  );
}
