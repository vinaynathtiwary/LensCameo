'use client';

import { useMemo, useRef, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import {
  ArrowUpRight,
  Check,
  Copy,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from 'lucide-react';
import { contactConfig } from '@/data/contact';
import { shootTypeOptions } from '@/data/services';
import {
  buildMailtoHref,
  buildTelHref,
  buildWhatsappHref,
  buildWhatsappQuickHref,
  formatEnquiryMessage,
  getSubmissionMode,
  resolveShootTypeFromParams,
  validateEnquiryForm,
  type EnquiryFormValues,
  type EnquiryValidationErrors,
} from '@/lib/enquiry';
import MediaPlate from './MediaPlate';

type SubmitStatus =
  | { kind: 'idle' }
  | { kind: 'submitting' }
  | { kind: 'confirmed'; message: string }
  | { kind: 'handoff'; messageText: string }
  | { kind: 'copy'; messageText: string }
  | { kind: 'error'; errorText: string; messageText: string };

export default function ContactWorkspace() {
  const searchParams = useSearchParams();

  const initialShootType = useMemo(
    () =>
      resolveShootTypeFromParams(
        searchParams.get('service'),
        searchParams.get('shoot'),
      ),
    [searchParams],
  );

  const [values, setValues] = useState<EnquiryFormValues>({
    name: '',
    shootType: initialShootType,
    contactMethod: '',
    shootDate: '',
    dateUndecided: false,
    cityOrVenue: '',
    brief: '',
  });
  const [errors, setErrors] = useState<EnquiryValidationErrors>({});
  const [status, setStatus] = useState<SubmitStatus>({ kind: 'idle' });
  const [copied, setCopied] = useState(false);

  const nameRef = useRef<HTMLInputElement | null>(null);
  const shootTypeRef = useRef<HTMLSelectElement | null>(null);
  const contactRef = useRef<HTMLInputElement | null>(null);
  const copyTextareaRef = useRef<HTMLTextAreaElement | null>(null);

  const [shootTypeOverride, setShootTypeOverride] = useState<string | null>(null);
  const effectiveShootType =
    shootTypeOverride !== null ? shootTypeOverride : initialShootType;

  const currentValues: EnquiryFormValues = {
    ...values,
    shootType: effectiveShootType,
  };

  const submissionMode = getSubmissionMode(contactConfig);
  const telHref = buildTelHref(contactConfig.phone);
  const quickWaHref = buildWhatsappQuickHref(
    contactConfig.whatsapp,
    currentValues.shootType || initialShootType,
  );
  const directEmail =
    contactConfig.email.trim() && /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(contactConfig.email.trim())
      ? contactConfig.email.trim()
      : '';
  const hasInstagram = Boolean(contactConfig.instagramUrl.trim());
  const hasAddress = Boolean(contactConfig.studioAddress.trim());
  const hasMapEmbed =
    hasAddress &&
    /^https:\/\//i.test(contactConfig.mapEmbedUrl.trim());

  const handleFieldChange = <K extends keyof EnquiryFormValues>(
    field: K,
    nextValue: EnquiryFormValues[K],
  ) => {
    if (field === 'shootType') {
      setShootTypeOverride(String(nextValue));
      setErrors((prev) => {
        if (!prev.shootType) return prev;
        const updated = { ...prev };
        delete updated.shootType;
        return updated;
      });
    } else {
      setValues((prev) => ({ ...prev, [field]: nextValue }));
      if (field === 'name') {
        setErrors((prev) => {
          if (!prev.name) return prev;
          const updated = { ...prev };
          delete updated.name;
          return updated;
        });
      } else if (field === 'contactMethod') {
        setErrors((prev) => {
          if (!prev.contactMethod) return prev;
          const updated = { ...prev };
          delete updated.contactMethod;
          return updated;
        });
      }
    }
    if (status.kind !== 'idle' && status.kind !== 'submitting') {
      setStatus({ kind: 'idle' });
      setCopied(false);
    }
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validateEnquiryForm(currentValues);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      if (validationErrors.name) {
        nameRef.current?.focus();
      } else if (validationErrors.shootType) {
        shootTypeRef.current?.focus();
      } else if (validationErrors.contactMethod) {
        contactRef.current?.focus();
      }
      return;
    }

    const formattedMessage = formatEnquiryMessage(currentValues);

    if (submissionMode === 'endpoint') {
      setStatus({ kind: 'submitting' });
      try {
        const response = await fetch(contactConfig.submissionEndpoint.trim(), {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            name: currentValues.name.trim(),
            shootType: currentValues.shootType.trim(),
            contactMethod: currentValues.contactMethod.trim(),
            shootDate: currentValues.dateUndecided
              ? 'Date not decided'
              : currentValues.shootDate.trim(),
            cityOrVenue: currentValues.cityOrVenue.trim(),
            brief: currentValues.brief.trim(),
            message: formattedMessage,
          }),
        });

        if (response.ok) {
          setStatus({
            kind: 'confirmed',
            message: 'Your enquiry has been received by our endpoint. We will follow up using the contact detail you shared.',
          });
        } else {
          setStatus({
            kind: 'error',
            errorText:
              'The enquiry endpoint did not confirm receipt. Your details are preserved below — please retry or copy the text.',
            messageText: formattedMessage,
          });
        }
      } catch {
        setStatus({
          kind: 'error',
          errorText:
            'We could not reach the enquiry endpoint. Your details are preserved below — please retry or copy the text.',
          messageText: formattedMessage,
        });
      }
      return;
    }

    if (submissionMode === 'handoff') {
      setStatus({ kind: 'handoff', messageText: formattedMessage });
      return;
    }

    setStatus({ kind: 'copy', messageText: formattedMessage });
  };

  const handleCopy = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
    } catch {
      copyTextareaRef.current?.select();
      try {
        document.execCommand('copy');
        setCopied(true);
      } catch {
        setCopied(false);
      }
    }
  };

  const generatedMailto =
    status.kind === 'handoff' || status.kind === 'copy' || status.kind === 'error'
      ? buildMailtoHref(
          directEmail,
          `Shoot enquiry: ${currentValues.shootType}`,
          status.messageText,
        )
      : null;

  const generatedWhatsapp =
    status.kind === 'handoff' || status.kind === 'copy' || status.kind === 'error'
      ? buildWhatsappHref(contactConfig.whatsapp, status.messageText)
      : null;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
      {/* Left: Short Enquiry Form */}
      <div className="lg:col-span-7 bg-[#FFFDF8] border border-[#DFD6C6] p-6 sm:p-9">
        <form onSubmit={handleSubmit} noValidate className="space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div>
              <label
                htmlFor="enquiry-name"
                className="block text-sm font-medium text-[#202124] mb-2"
              >
                Your name <span aria-hidden="true" className="text-[#8B5E00]">*</span>
              </label>
              <input
                ref={nameRef}
                id="enquiry-name"
                name="name"
                type="text"
                autoComplete="name"
                required
                value={values.name}
                onChange={(event) => handleFieldChange('name', event.target.value)}
                aria-invalid={Boolean(errors.name)}
                aria-describedby={errors.name ? 'enquiry-name-error' : undefined}
                placeholder="e.g. Meera Nair"
                className={`w-full min-h-[46px] px-3.5 py-2.5 bg-[#FFFDF8] border text-sm text-[#202124] placeholder:text-[#78716C] ${
                  errors.name ? 'border-[#9B2C2C]' : 'border-[#D4CBB8]'
                }`}
              />
              {errors.name && (
                <p id="enquiry-name-error" role="alert" className="mt-1.5 text-xs text-[#9B2C2C]">
                  {errors.name}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="enquiry-contact"
                className="block text-sm font-medium text-[#202124] mb-2"
              >
                Phone or email <span aria-hidden="true" className="text-[#8B5E00]">*</span>
              </label>
              <input
                ref={contactRef}
                id="enquiry-contact"
                name="contactMethod"
                type="text"
                required
                value={values.contactMethod}
                onChange={(event) =>
                  handleFieldChange('contactMethod', event.target.value)
                }
                aria-invalid={Boolean(errors.contactMethod)}
                aria-describedby={
                  errors.contactMethod
                    ? 'enquiry-contact-error'
                    : 'enquiry-contact-hint'
                }
                placeholder="Phone number or email address"
                className={`w-full min-h-[46px] px-3.5 py-2.5 bg-[#FFFDF8] border text-sm text-[#202124] placeholder:text-[#78716C] ${
                  errors.contactMethod ? 'border-[#9B2C2C]' : 'border-[#D4CBB8]'
                }`}
              />
              {errors.contactMethod ? (
                <p
                  id="enquiry-contact-error"
                  role="alert"
                  className="mt-1.5 text-xs text-[#9B2C2C]"
                >
                  {errors.contactMethod}
                </p>
              ) : (
                <p id="enquiry-contact-hint" className="mt-1.5 text-xs text-[#57534E]">
                  One contact method is enough for us to reply.
                </p>
              )}
            </div>
          </div>

          <div>
            <label
              htmlFor="enquiry-shoot-type"
              className="block text-sm font-medium text-[#202124] mb-2"
            >
              Type of shoot <span aria-hidden="true" className="text-[#8B5E00]">*</span>
            </label>
            <select
              ref={shootTypeRef}
              id="enquiry-shoot-type"
              name="shootType"
              required
              value={currentValues.shootType}
              onChange={(event) =>
                handleFieldChange('shootType', event.target.value)
              }
              aria-invalid={Boolean(errors.shootType)}
              aria-describedby={
                errors.shootType ? 'enquiry-shoot-type-error' : undefined
              }
              className={`w-full min-h-[46px] px-3.5 py-2.5 bg-[#FFFDF8] border text-sm text-[#202124] ${
                errors.shootType ? 'border-[#9B2C2C]' : 'border-[#D4CBB8]'
              }`}
            >
              <option value="">Select a shoot type</option>
              {shootTypeOptions.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
            {errors.shootType && (
              <p
                id="enquiry-shoot-type-error"
                role="alert"
                className="mt-1.5 text-xs text-[#9B2C2C]"
              >
                {errors.shootType}
              </p>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 items-start">
            <div>
              <label
                htmlFor="enquiry-date"
                className="block text-sm font-medium text-[#202124] mb-2"
              >
                Shoot date <span className="font-normal text-[#57534E]">(optional)</span>
              </label>
              <input
                id="enquiry-date"
                name="shootDate"
                type="date"
                disabled={values.dateUndecided}
                value={values.dateUndecided ? '' : values.shootDate}
                onChange={(event) =>
                  handleFieldChange('shootDate', event.target.value)
                }
                className="w-full min-h-[46px] px-3.5 py-2.5 bg-[#FFFDF8] border border-[#D4CBB8] text-sm text-[#202124] disabled:bg-[#EDE6D8] disabled:text-[#78716C]"
              />
              <label className="mt-2.5 inline-flex items-center gap-2.5 text-sm text-[#57534E] cursor-pointer">
                <input
                  type="checkbox"
                  checked={values.dateUndecided}
                  onChange={(event) =>
                    handleFieldChange('dateUndecided', event.target.checked)
                  }
                  className="w-4 h-4 accent-[#202124]"
                />
                <span>Date not decided</span>
              </label>
            </div>

            <div>
              <label
                htmlFor="enquiry-city"
                className="block text-sm font-medium text-[#202124] mb-2"
              >
                City or venue <span className="font-normal text-[#57534E]">(optional)</span>
              </label>
              <input
                id="enquiry-city"
                name="cityOrVenue"
                type="text"
                value={values.cityOrVenue}
                onChange={(event) =>
                  handleFieldChange('cityOrVenue', event.target.value)
                }
                placeholder="e.g. Gurugram, Noida, South Delhi"
                className="w-full min-h-[46px] px-3.5 py-2.5 bg-[#FFFDF8] border border-[#D4CBB8] text-sm text-[#202124] placeholder:text-[#78716C]"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="enquiry-brief"
              className="block text-sm font-medium text-[#202124] mb-2"
            >
              Short brief <span className="font-normal text-[#57534E]">(optional)</span>
            </label>
            <textarea
              id="enquiry-brief"
              name="brief"
              rows={4}
              value={values.brief}
              onChange={(event) => handleFieldChange('brief', event.target.value)}
              placeholder="Tell us briefly about the occasion, car handover, documentary subject, or brand shoot."
              className="w-full px-3.5 py-2.5 bg-[#FFFDF8] border border-[#D4CBB8] text-sm text-[#202124] placeholder:text-[#78716C] resize-y"
            />
          </div>

          <div className="pt-2 flex flex-col sm:flex-row sm:items-center gap-4">
            <button
              type="submit"
              disabled={status.kind === 'submitting'}
              className="inline-flex items-center justify-center min-h-[48px] px-7 bg-[#E5AD43] text-[#202124] text-sm font-medium hover:bg-[#EEBD5D] disabled:opacity-60 transition-colors whitespace-nowrap"
            >
              {status.kind === 'submitting'
                ? 'Sending enquiry...'
                : submissionMode === 'endpoint'
                  ? 'Send enquiry'
                  : submissionMode === 'handoff'
                    ? 'Prepare enquiry'
                    : 'Prepare enquiry text'}
            </button>
            <p className="text-xs text-[#57534E] leading-relaxed">
              {submissionMode === 'endpoint'
                ? 'Submits directly to our configured enquiry endpoint.'
                : submissionMode === 'handoff'
                  ? 'Prepares your message to send directly via email or WhatsApp.'
                  : 'No live submission endpoint is connected yet. Preparing creates copy-ready text you can send directly.'}
            </p>
          </div>
        </form>

        {/* Honest Outcome / Handoff Panels */}
        {status.kind === 'confirmed' && (
          <div
            role="status"
            className="mt-8 border border-[#2E5A3C] bg-[#F2F7F3] p-6"
          >
            <div className="flex items-center gap-2.5 text-[#20452C] font-medium text-sm">
              <Check className="w-4 h-4" strokeWidth={2} />
              <span>Enquiry received</span>
            </div>
            <p className="mt-2 text-sm text-[#202124] leading-relaxed">
              {status.message}
            </p>
          </div>
        )}

        {(status.kind === 'handoff' ||
          status.kind === 'copy' ||
          status.kind === 'error') && (
          <div
            role="status"
            className="mt-8 border border-[#202124] bg-[#F5F0E4] p-6"
            data-testid="enquiry-handoff-panel"
          >
            <div className="flex items-center gap-3">
              <span aria-hidden="true" className="marigold-rule-sm" />
              <h2 className="font-serif text-xl text-[#202124]">
                {status.kind === 'error'
                  ? 'Could not send automatically'
                  : status.kind === 'handoff'
                    ? 'Ready to send directly'
                    : 'Enquiry text ready to copy'}
              </h2>
            </div>

            <p className="mt-2.5 text-sm leading-relaxed text-[#57534E]">
              {status.kind === 'error'
                ? status.errorText
                : status.kind === 'handoff'
                  ? 'This site does not send messages automatically yet. Choose email or WhatsApp below to send your prefilled enquiry, or copy the text.'
                  : 'No enquiry endpoint, email address, or WhatsApp number is configured yet, so this message has not been sent. Copy the text below and share it with LensCameo directly.'}
            </p>

            <div className="mt-5 flex flex-wrap gap-3">
              {generatedWhatsapp && (
                <a
                  href={generatedWhatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 min-h-[44px] px-5 bg-[#E5AD43] text-[#202124] text-sm font-medium hover:bg-[#EEBD5D] transition-colors"
                >
                  <MessageCircle className="w-4 h-4" strokeWidth={1.7} />
                  <span>Continue on WhatsApp</span>
                </a>
              )}
              {generatedMailto && (
                <a
                  href={generatedMailto}
                  className="inline-flex items-center gap-2 min-h-[44px] px-5 bg-[#202124] text-[#FAF6ED] text-sm font-medium hover:bg-[#34353A] transition-colors"
                >
                  <Mail className="w-4 h-4" strokeWidth={1.7} />
                  <span>Send via Email</span>
                </a>
              )}
              <button
                type="button"
                onClick={() => handleCopy(status.messageText)}
                className="inline-flex items-center gap-2 min-h-[44px] px-5 border border-[#202124] bg-transparent text-[#202124] text-sm font-medium hover:bg-[#202124] hover:text-[#FAF6ED] transition-colors"
              >
                {copied ? (
                  <>
                    <Check className="w-4 h-4" strokeWidth={1.8} />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4" strokeWidth={1.6} />
                    <span>Copy enquiry text</span>
                  </>
                )}
              </button>
            </div>

            <div className="mt-5">
              <label htmlFor="prepared-enquiry-text" className="sr-only">
                Prepared enquiry text
              </label>
              <textarea
                ref={copyTextareaRef}
                id="prepared-enquiry-text"
                readOnly
                rows={8}
                value={status.messageText}
                className="w-full p-3.5 bg-[#FFFDF8] border border-[#D4CBB8] text-xs leading-relaxed text-[#202124] font-mono"
              />
            </div>
          </div>
        )}
      </div>

      {/* Right: Service Area & Configured Channels Only */}
      <aside className="lg:col-span-5 space-y-9">
        <MediaPlate
          src="/images/editorial/hero-optical.jpg"
          alt="Editorial studio still life of brass lens and prism in warm marigold sunlight"
          aspectClass="aspect-[16/9]"
          tone="charcoal"
          framed
        />
        <div>
          <div className="flex items-center gap-3">
            <span aria-hidden="true" className="marigold-rule-sm" />
            <h2 className="font-serif text-[1.75rem] font-medium text-[#202124]">Service area</h2>
          </div>
          <p className="mt-3 text-base leading-relaxed text-[#202124]">
            {contactConfig.serviceAreaStatement}
          </p>
          <p className="mt-2 text-sm leading-relaxed text-[#57534E]">
            Available on location for homes, ceremony venues, dealerships, workplaces, and outdoor shoots across Delhi NCR.
          </p>
        </div>

        {(telHref || quickWaHref || directEmail || hasInstagram || hasAddress) ? (
          <div className="pt-8 border-t border-[#E8E1D5] space-y-5">
            <div className="flex items-center gap-3">
              <span aria-hidden="true" className="marigold-rule-sm" />
              <h2 className="font-serif text-2xl text-[#202124]">Direct contact</h2>
            </div>

            <ul className="space-y-4 text-sm text-[#202124]">
              {telHref && (
                <li className="flex items-center gap-3">
                  <Phone className="w-4 h-4 text-[#57534E] shrink-0" strokeWidth={1.6} />
                  <a href={telHref} className="hover:underline underline-offset-4">
                    {contactConfig.phone}
                  </a>
                </li>
              )}

              {quickWaHref && (
                <li className="flex items-center gap-3">
                  <MessageCircle className="w-4 h-4 text-[#57534E] shrink-0" strokeWidth={1.6} />
                  <a
                    href={quickWaHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 hover:underline underline-offset-4"
                  >
                    <span>WhatsApp enquiry</span>
                    <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={1.6} />
                  </a>
                </li>
              )}

              {directEmail && (
                <li className="flex items-center gap-3">
                  <Mail className="w-4 h-4 text-[#57534E] shrink-0" strokeWidth={1.6} />
                  <a
                    href={`mailto:${directEmail}`}
                    className="hover:underline underline-offset-4"
                  >
                    {directEmail}
                  </a>
                </li>
              )}

              {hasInstagram && (
                <li className="flex items-center gap-3">
                  <ArrowUpRight className="w-4 h-4 text-[#57534E] shrink-0" strokeWidth={1.6} />
                  <a
                    href={contactConfig.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:underline underline-offset-4"
                  >
                    Instagram
                    {contactConfig.instagramHandle
                      ? ` (@${contactConfig.instagramHandle.replace(/^@/, '')})`
                      : ''}
                  </a>
                </li>
              )}

              {hasAddress && (
                <li className="flex items-start gap-3 pt-1">
                  <MapPin className="w-4 h-4 text-[#57534E] shrink-0 mt-0.5" strokeWidth={1.6} />
                  <span className="leading-relaxed text-[#57534E]">
                    {contactConfig.studioAddress}
                  </span>
                </li>
              )}
            </ul>

            {hasMapEmbed && (
              <div className="pt-4">
                <div className="w-full aspect-[4/3] border border-[#E8E1D5] bg-[#EDE6D8]">
                  <iframe
                    src={contactConfig.mapEmbedUrl.trim()}
                    title="LensCameo Motion Production studio location map"
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    className="w-full h-full border-0"
                  />
                </div>
              </div>
            )}
          </div>
        ) : (
          <div className="pt-8 border-t border-[#E8E1D5]">
            <div className="flex items-center gap-3">
              <span aria-hidden="true" className="marigold-rule-sm" />
              <h2 className="font-serif text-xl text-[#202124]">Contact channels</h2>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-[#57534E]">
              Phone, WhatsApp, email, Instagram, and studio address appear here automatically once added in{' '}
              <span className="font-mono text-[0.8rem] text-[#202124]">/data/contact.ts</span>.
            </p>
          </div>
        )}

        <div className="pt-8 border-t border-[#E8E1D5]">
          <p className="text-xs leading-relaxed text-[#57534E]">
            Helpful details to include when writing: approximate date or month, city or venue, and whether you are looking for photography, film, or both.
          </p>
        </div>
      </aside>
    </div>
  );
}
