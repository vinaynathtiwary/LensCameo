'use client';
import { useState, useRef, useEffect, useLayoutEffect } from 'react';
import { ArrowRight, ArrowLeft } from 'lucide-react';
import { portfolios } from '@/data/collections';
import { links } from './Studio';
const steps = ['Choose your shoot', 'Date & location', 'Contact details'];
const types = {
  'weddings-pre-weddings': 'Wedding or pre-wedding',
  'birthdays-family': 'Birthday or family',
  automotive: 'Automotive',
  documentaries: 'Documentary',
  brands: 'Brand',
  portraits: 'Portrait',
  'social-videos': 'Short-form social video',
  other: 'Other',
};
function message(form: HTMLFormElement) {
  const lines = Array.from(new FormData(form))
    .filter(([, value]) => String(value).trim())
    .map(([key, value]) => key + ': ' + String(value).trim());
  return [
    'Hello LensCameo, could you check availability and share a quote?',
    ...lines,
  ].join('\n');
}
export default function ContactWorkspace() {
  const [step, setStep] = useState(0);
  const [draft, review] = useState('');
  const [phoneError, setPhoneError] = useState('');
  const [status, notify] = useState('');
  const phone = useRef<HTMLInputElement>(null);
  const shoot = useRef<HTMLSelectElement>(null);
  const coverage = useRef<HTMLSelectElement>(null);
  useEffect(() => {
    const match = portfolios.find((p) => p.path === location.hash.slice(1));
    if (match && shoot.current && coverage.current) {
      shoot.current.value = types[match.slug];
      coverage.current.value =
        match.format === 'photo' ? 'Photography' : 'Film';
    }
  }, []);
  const heading = useRef<HTMLHeadingElement>(null);
  const previous = useRef(step);
  useLayoutEffect(() => {
    if (previous.current === step) return;
    previous.current = step;
    const title = heading.current;
    if (!title) return;
    title.focus({ preventScroll: true });
    const top = title.getBoundingClientRect().top;
    const offset = (document.querySelector('header')?.offsetHeight ?? 76) + 18;
    if (top < offset || top > window.innerHeight * 0.4)
      window.scrollBy({ top: top - offset, behavior: 'instant' });
  }, [step]);
  function go(next: number) {
    if (next !== 2) {
      phone.current?.setCustomValidity('');
      setPhoneError('');
    }
    setStep(next);
  }
  return (
    <form
      id="enquiry"
      method="post"
      onChange={(e) => {
        notify('');
        if (step === 2) review(message(e.currentTarget));
      }}
      aria-labelledby="step"
      onSubmit={(e) => {
        e.preventDefault();
        if (step < 2) {
          if (step === 1) {
            review(message(e.currentTarget));
          }
          go(step + 1);
          return;
        }
        window.location.href =
          links.WhatsApp +
          '?text=' +
          encodeURIComponent(message(e.currentTarget));
      }}
    >
      <div className="eyebrow">Step {step + 1} of 3</div>
      <div className="progress">
        {steps.map((s, i) => (
          <span key={s} className={i <= step ? 'done' : ''} />
        ))}
      </div>
      <h2 id="step" ref={heading} tabIndex={-1}>
        {steps[step]}
      </h2>
      <fieldset hidden={step !== 0}>
        <label>
          Shoot type
          <select ref={shoot} name="Shoot type" required defaultValue="">
            <option disabled value="">
              Choose a shoot
            </option>
            {Object.values(types).map((s) => (
              <option key={s}>{s}</option>
            ))}
          </select>
        </label>
        <label>
          Coverage
          <select ref={coverage} name="Coverage">
            {['Unsure', 'Photography', 'Film', 'Both'].map((x) => (
              <option key={x}>{x}</option>
            ))}
          </select>
        </label>
      </fieldset>
      <fieldset hidden={step !== 1}>
        <label>
          Date (optional)
          <input type="date" name="Date" />
        </label>
        <label>
          Location (optional)
          <input name="Location" maxLength={100} placeholder="City or venue" />
        </label>
        <label>
          Additional details (optional)
          <input
            name="Details"
            maxLength={500}
            placeholder="Coverage, timing or questions"
          />
        </label>
      </fieldset>
      <fieldset hidden={step !== 2}>
        <label>
          Name (optional)
          <input name="Name" maxLength={80} autoComplete="name" />
        </label>
        <label>
          Phone (optional)
          <input
            ref={phone}
            type="tel"
            name="Phone"
            autoComplete="tel"
            pattern={
              step === 2
                ? String.raw`\+?(?:[ \(\)\-]*[0-9]){7,15}[ \(\)\-]*`
                : undefined
            }
            aria-describedby="phone-error"
            aria-invalid={Boolean(phoneError)}
            onInvalid={(e) => {
              if (step === 2) {
                setPhoneError(e.currentTarget.title);
                e.currentTarget.setCustomValidity(e.currentTarget.title);
              }
            }}
            onInput={(e) => {
              setPhoneError('');
              e.currentTarget.setCustomValidity('');
            }}
            title="Enter 7 to 15 digits, with an optional + prefix"
          />
        </label>
        <span role="alert" id="phone-error">
          {phoneError}
        </span>
        <h3>Review your draft</h3>
        <p className="draft">{draft}</p>
        <button
          type="button"
          onClick={async () => {
            try {
              await navigator.clipboard.writeText(draft);
              notify('Draft copied.');
            } catch {
              notify('Select the text above and copy it manually.');
            }
          }}
        >
          Copy draft
        </button>
        <span role="status">{status}</span>
        <p>
          Continuing shares these details with WhatsApp and may save them in
          browser history. Send only when ready. <a href="/privacy">Privacy</a>
        </p>
      </fieldset>
      <div className="form-buttons">
        {step > 0 && (
          <button type="button" onClick={() => go(step - 1)}>
            <ArrowLeft size={16} /> Back
          </button>
        )}
        <button type="submit" className="cta">
          {step === 2 ? 'Continue to WhatsApp' : 'Next'}
          <ArrowRight size={17} />
        </button>
      </div>
    </form>
  );
}
