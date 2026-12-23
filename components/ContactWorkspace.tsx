'use client';
import { useState, useRef } from 'react';
import { ArrowRight, ArrowLeft } from 'lucide-react';
import { links } from './Studio';
const steps = ['Choose your shoot', 'Date & location', 'Contact details'];
const types = [
  'Wedding or pre-wedding',
  'Birthday or family',
  'Automotive',
  'Documentary',
  'Brand',
  'Portrait',
  'Other',
];
export default function ContactWorkspace() {
  const [step, setStep] = useState(0);
  const heading = useRef<HTMLHeadingElement>(null);
  function go(next: number) {
    setStep(next);
    requestAnimationFrame(() => heading.current?.focus());
  }
  return (
    <form
      id="enquiry"
      aria-labelledby="step"
      onSubmit={(e) => {
        e.preventDefault();
        if (step < 2) {
          go(step + 1);
          return;
        }
        const entries = Array.from(new FormData(e.currentTarget)).filter(
          ([, v]) => String(v).trim(),
        );
        window.location.href =
          links.WhatsApp +
          '?text=' +
          encodeURIComponent(
            'Hello LensCameo, could you check availability for my shoot?\n' +
              entries.map(([k, v]) => k + ': ' + String(v).trim()).join('\n'),
          );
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
          <select name="Shoot type" required defaultValue="">
            <option disabled value="">
              Choose a shoot
            </option>
            {types.map((s) => (
              <option key={s}>{s}</option>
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
          <input name="Location" placeholder="City or venue" />
        </label>
      </fieldset>
      <fieldset hidden={step !== 2} disabled={step !== 2}>
        <label>
          Name
          <input name="Name" required pattern=".*\S.*" autoComplete="name" />
        </label>
        <label>
          Phone
          <input
            type="tel"
            name="Phone"
            autoComplete="tel"
            required
            pattern="\+?(?:[0-9] *){7,15}"
            title="Enter 7 to 15 digits, with an optional + prefix"
          />
        </label>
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
