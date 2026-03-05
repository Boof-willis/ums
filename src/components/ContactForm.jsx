import { useState, useEffect, useRef } from 'react';

const PHONE_RE = /^[\d\s()+-]{7,}$/;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const SERVICE_OPTIONS = [
  { value: '', label: 'Select a service…' },
  { value: 'local-residential', label: 'Local Residential' },
  { value: 'long-distance', label: 'Long-Distance' },
  { value: 'commercial-office', label: 'Commercial / Office' },
  { value: 'packing-only', label: 'Packing Only' },
  { value: 'labor-only', label: 'Labor Only' },
  { value: 'single-item-specialty', label: 'Single Item / Specialty' },
  { value: 'delivery', label: 'Delivery' },
  { value: 'not-sure', label: 'Not Sure Yet' },
];

const PACKING_OPTIONS = [
  { value: '', label: 'Select…' },
  { value: 'yes', label: 'Yes' },
  { value: 'no', label: 'No' },
  { value: 'not-sure', label: 'Not Sure' },
];

const STEPS = [
  { num: 1, label: 'Your Move' },
  { num: 2, label: 'Your Info' },
  { num: 3, label: 'Confirm' },
];

const UTM_KEYS = [
  'utm_source', 'utm_medium', 'utm_campaign', 'utm_content',
  'utm_term', 'gclid', 'fbclid', 'referrer', 'landing_page',
];

function getUtmData() {
  const data = {};
  try {
    UTM_KEYS.forEach((k) => {
      data[k] = sessionStorage.getItem(k) || '';
    });
    if (!data.utm_source) data.utm_source = 'direct';
  } catch { /* SSR / privacy guard */ }
  return data;
}

const inputClass =
  'mt-1 w-full min-h-[48px] rounded-xl border border-dark/10 bg-background px-4 py-3 font-body text-dark placeholder:text-dark/30 focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20';
const labelClass = 'block font-body text-sm font-medium text-dark';
const errorClass = 'text-red-500 text-xs mt-1 font-body';

export default function ContactForm({ formId }) {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    service_type: '',
    move_date: '',
    name: '',
    phone: '',
    email: '',
    packing_needed: '',
  });
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [submitError, setSubmitError] = useState(false);
  const wrapperRef = useRef(null);

  useEffect(() => {
    const staticCard = document.getElementById('estimate-form-card');
    if (staticCard) staticCard.style.display = 'none';
    return () => {
      if (staticCard) staticCard.style.display = '';
    };
  }, []);

  const set = (field) => (e) => {
    setFormData((prev) => ({ ...prev, [field]: e.target.value }));
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: null }));
  };

  function validate(s) {
    const e = {};
    if (s === 1) {
      if (!formData.service_type) e.service_type = 'Please select a service type.';
      if (!formData.move_date) e.move_date = 'Please choose a move date.';
    } else if (s === 2) {
      if (!formData.name || formData.name.trim().length < 2)
        e.name = 'Name must be at least 2 characters.';
      if (!PHONE_RE.test(formData.phone)) e.phone = 'Enter a valid phone number.';
    } else if (s === 3) {
      if (!EMAIL_RE.test(formData.email)) e.email = 'Enter a valid email address.';
    }
    setErrors(e);
    return Object.keys(e).length === 0;
  }

  function next() {
    if (validate(step)) setStep((s) => Math.min(s + 1, 3));
  }
  function back() {
    setStep((s) => Math.max(s - 1, 1));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    if (!validate(3)) return;
    setIsSubmitting(true);
    setSubmitError(false);

    const payload = { ...formData, ...getUtmData(), submitted_at: new Date().toISOString() };

    try {
      // TODO: Replace with real webhook URL before launch
      console.log('Form payload:', payload);
      await new Promise((r) => setTimeout(r, 800));
      setIsSuccess(true);
    } catch {
      setSubmitError(true);
    } finally {
      setIsSubmitting(false);
    }
  }

  if (isSuccess) {
    return (
      <div
        ref={wrapperRef}
        className="rounded-card border border-dark/5 bg-white p-8 shadow-lg shadow-dark/5 md:p-12 text-center"
      >
        <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-secondary/10">
          <svg className="h-8 w-8 text-secondary" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h3 className="font-heading text-2xl font-bold text-dark">Thanks! We're on it.</h3>
        <p className="mt-3 font-body text-dark/60">
          We'll call you within 30 minutes to discuss your move. Keep an eye on your phone!
        </p>
        <p className="mt-6 font-data text-xs text-dark/40">
          Need us sooner?{' '}
          <a href="tel:+18019800223" className="font-semibold text-accent hover:underline">
            (801) 980-0223
          </a>
        </p>
      </div>
    );
  }

  const Field = ({ id, label, error, children }) => (
    <div>
      <label htmlFor={id} className={labelClass}>{label}</label>
      {children}
      {error && <p className={errorClass} role="alert">{error}</p>}
    </div>
  );

  return (
    <div
      ref={wrapperRef}
      className="rounded-card border border-dark/5 bg-white p-8 shadow-lg shadow-dark/5 md:p-12"
    >
      <h2 className="font-heading text-2xl font-bold text-dark md:text-3xl">
        Get Your Free Estimate
      </h2>
      <p className="mt-2 font-body text-dark/60">
        Tell us about your move and we'll get back to you within 30 minutes.
      </p>

      {/* Step indicators */}
      <div className="mt-8 flex items-center gap-6" aria-label="Form progress">
        {STEPS.map(({ num, label: l }) => {
          const active = num <= step;
          return (
            <div key={num} className="flex items-center gap-2">
              <span
                className={`flex h-8 w-8 items-center justify-center rounded-full font-data text-xs font-bold transition-colors duration-300 ${
                  active ? 'bg-accent text-white' : 'border-2 border-dark/10 text-dark/30'
                }`}
              >
                {num}
              </span>
              <span
                className={`font-data text-xs uppercase tracking-widest transition-colors duration-300 ${
                  active ? 'text-dark/70' : 'text-dark/30'
                }`}
              >
                {l}
              </span>
            </div>
          );
        })}
      </div>

      <form onSubmit={handleSubmit} className="mt-8" noValidate>

        {/* Step 1 */}
        {step === 1 && (
          <div className="space-y-5">
            <Field id="service-type" label="Service Type" error={errors.service_type}>
              <select id="service-type" name="service_type" value={formData.service_type} onChange={set('service_type')} className={inputClass}>
                {SERVICE_OPTIONS.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
              </select>
            </Field>
            <Field id="move-date" label="Move Date" error={errors.move_date}>
              <input type="date" id="move-date" name="move_date" value={formData.move_date} onChange={set('move_date')} className={inputClass} />
            </Field>
            <button type="button" onClick={next} className="group relative mt-4 w-full overflow-hidden rounded-full bg-accent px-8 py-4 text-white transition-transform duration-400 ease-magnetic hover:scale-[1.03]">
              <span className="absolute inset-0 translate-y-full bg-dark transition-transform duration-500 ease-magnetic group-hover:translate-y-0" />
              <span className="relative z-10 font-body font-semibold tracking-wide">Next</span>
            </button>
          </div>
        )}

        {/* Step 2 */}
        {step === 2 && (
          <div className="space-y-5">
            <Field id="full-name" label="Name" error={errors.name}>
              <input type="text" id="full-name" name="name" autoComplete="name" placeholder="Your full name" value={formData.name} onChange={set('name')} className={inputClass} />
            </Field>
            <Field id="phone" label="Phone" error={errors.phone}>
              <input type="tel" id="phone" name="phone" inputMode="tel" autoComplete="tel" placeholder="(801) 555-0000" value={formData.phone} onChange={set('phone')} className={inputClass} />
            </Field>
            <div className="flex gap-3 pt-2">
              <button type="button" onClick={back} className="flex-1 rounded-full border-2 border-dark/10 px-6 py-4 font-body font-semibold tracking-wide text-dark transition-colors duration-300 hover:border-dark/30 hover:bg-dark/5">
                Back
              </button>
              <button type="button" onClick={next} className="group relative flex-1 overflow-hidden rounded-full bg-accent px-8 py-4 text-white transition-transform duration-400 ease-magnetic hover:scale-[1.03]">
                <span className="absolute inset-0 translate-y-full bg-dark transition-transform duration-500 ease-magnetic group-hover:translate-y-0" />
                <span className="relative z-10 font-body font-semibold tracking-wide">Next</span>
              </button>
            </div>
          </div>
        )}

        {/* Step 3 */}
        {step === 3 && (
          <div className="space-y-5">
            <Field id="email" label="Email" error={errors.email}>
              <input type="email" id="email" name="email" inputMode="email" autoComplete="email" placeholder="you@example.com" value={formData.email} onChange={set('email')} className={inputClass} />
            </Field>
            <Field id="packing-needed" label="Packing Needed?">
              <select id="packing-needed" name="packing_needed" value={formData.packing_needed} onChange={set('packing_needed')} className={inputClass}>
                {PACKING_OPTIONS.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
              </select>
            </Field>
            <div className="flex gap-3 pt-2">
              <button type="button" onClick={back} className="flex-1 rounded-full border-2 border-dark/10 px-6 py-4 font-body font-semibold tracking-wide text-dark transition-colors duration-300 hover:border-dark/30 hover:bg-dark/5">
                Back
              </button>
              <button type="submit" disabled={isSubmitting} className="group relative flex-1 overflow-hidden rounded-full bg-accent px-8 py-4 text-white transition-transform duration-400 ease-magnetic hover:scale-[1.03] disabled:opacity-60 disabled:pointer-events-none">
                <span className="absolute inset-0 translate-y-full bg-dark transition-transform duration-500 ease-magnetic group-hover:translate-y-0" />
                <span className="relative z-10 font-body font-semibold tracking-wide">
                  {isSubmitting ? 'Sending…' : 'Get Your Free Estimate'}
                </span>
              </button>
            </div>

            {submitError && (
              <div className="mt-4 rounded-xl border border-red-200 bg-red-50 p-4 text-center" role="alert">
                <p className="font-body text-sm text-red-700">Something went wrong. Please try again or call us directly.</p>
                <a href="tel:+18019800223" className="mt-2 inline-block font-heading text-lg font-bold text-primary hover:text-accent">
                  (801) 980-0223
                </a>
              </div>
            )}

            <p className="pt-2 text-center font-data text-xs text-dark/40">★★★★★ Rated 5.0 on Google</p>
          </div>
        )}
      </form>

      <div className="mt-8 border-l-2 border-accent pl-5">
        <p className="font-body text-sm italic text-dark/60">
          "Joshua and Danny provided hands down the best service I've ever received from a moving company. They were fast, professional, even disassembled and reassembled my bed. 10/10"
        </p>
        <p className="mt-2 font-data text-xs uppercase tracking-widest text-dark/40">Jonathan E.</p>
      </div>
    </div>
  );
}
