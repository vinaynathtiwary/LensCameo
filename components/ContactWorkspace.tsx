'use client';
import { links } from './Studio';
export default function ContactWorkspace() {
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        const entries = Array.from(new FormData(e.currentTarget)).filter(
          ([, v]) => String(v).trim(),
        );
        window.location.href =
          links.WhatsApp +
          '?text=' +
          encodeURIComponent(
            'Hello LensCameo, I’d like to plan a shoot.\n' +
              entries.map(([k, v]) => k + ': ' + v).join('\n'),
          );
      }}
    >
      <label>
        Name
        <input name="Name" required pattern=".*\S.*" autoComplete="name" />
      </label>
      <label>
        Shoot type
        <select name="Shoot type" required defaultValue="">
          <option disabled value="">
            Choose a shoot
          </option>
          {[
            'Wedding or pre-wedding',
            'Birthday or family',
            'Automotive',
            'Documentary',
            'Brand',
            'Portrait',
            'Other',
          ].map((s) => (
            <option key={s}>{s}</option>
          ))}
        </select>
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
      <label>
        Date (optional)
        <input type="date" name="Date" />
      </label>
      <label>
        Location (optional)
        <input name="Location" />
      </label>
      <button className="cta">Continue to WhatsApp ↗</button>
    </form>
  );
}
