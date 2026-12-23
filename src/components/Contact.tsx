import {
  useEffect,
  useState,
  type ChangeEvent,
  type FocusEvent,
  type FormEvent,
  type ReactNode,
} from 'react';
import { AlertCircle, ArrowRight, CheckCircle2, Info, Mail, MapPin, Pencil, Phone } from 'lucide-react';
import Reveal from './Reveal';
import SectionHeading from './SectionHeading';
import {
  ADDRESS,
  EMAIL,
  MAPS_URL,
  PHONE_DISPLAY,
  PHONE_TEL,
  propertyTypes,
  serviceOptions,
} from '../data/site';
import { btnDark, btnPrimary, container, errorClass, inputClass, labelClass } from '../lib/ui';

type FormValues = {
  fullName: string;
  email: string;
  phone: string;
  postcode: string;
  service: string;
  propertyType: string;
  preferredDate: string;
  message: string;
};

type FormErrors = Partial<Record<keyof FormValues, string>>;

export type EnquiryRequest = {
  service: string;
  nonce: number;
};

const emptyForm: FormValues = {
  fullName: '',
  email: '',
  phone: '',
  postcode: '',
  service: '',
  propertyType: '',
  preferredDate: '',
  message: '',
};

const fieldOrder: (keyof FormValues)[] = [
  'fullName',
  'email',
  'phone',
  'postcode',
  'service',
  'propertyType',
  'preferredDate',
  'message',
];

function todayISO() {
  const now = new Date();
  const local = new Date(now.getTime() - now.getTimezoneOffset() * 60000);
  return local.toISOString().slice(0, 10);
}

function validate(values: FormValues): FormErrors {
  const errors: FormErrors = {};

  if (values.fullName.trim().length < 2) {
    errors.fullName = 'Please enter your full name.';
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(values.email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }
  const digits = values.phone.replace(/\D/g, '');
  if (digits.length < 10 || digits.length > 15) {
    errors.phone = 'Please enter a valid phone number.';
  }
  if (!/^[A-Za-z]{1,2}\d[A-Za-z\d]?\s*\d[A-Za-z]{2}$/.test(values.postcode.trim())) {
    errors.postcode = 'Please enter a valid UK postcode, for example W5 4DW.';
  }
  if (!values.service) {
    errors.service = 'Please choose a cleaning service.';
  }
  if (!values.propertyType) {
    errors.propertyType = 'Please choose a property type.';
  }
  if (values.preferredDate) {
    const picked = new Date(`${values.preferredDate}T00:00:00`);
    const today = new Date(`${todayISO()}T00:00:00`);
    if (Number.isNaN(picked.getTime()) || picked < today) {
      errors.preferredDate = 'Please choose today or a future date.';
    }
  }
  if (values.message.trim().length < 10) {
    errors.message = 'Please add a few details (at least 10 characters).';
  }

  return errors;
}

type FormFieldProps = {
  id: string;
  label: string;
  error?: string;
  required?: boolean;
  className?: string;
  children: ReactNode;
};

function FormField({ id, label, error, required = true, className = '', children }: FormFieldProps) {
  return (
    <div className={className}>
      <label htmlFor={id} className={labelClass}>
        {label}
        {required ? (
          <span aria-hidden="true" className="text-fresh-600">
            {' '}
            *
          </span>
        ) : (
          <span className="ml-1 font-normal text-forest-900/45">(optional)</span>
        )}
      </label>
      {children}
      {error ? (
        <p id={`${id}-error`} role="alert" className={errorClass}>
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
          {error}
        </p>
      ) : null}
    </div>
  );
}

export default function Contact({ requestedService }: { requestedService: EnquiryRequest }) {
  const [values, setValues] = useState<FormValues>(emptyForm);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (!requestedService.service) return;
    setValues((prev) => ({ ...prev, service: requestedService.service }));
    setErrors((prev) => ({ ...prev, service: undefined }));
    setSubmitted(false);
  }, [requestedService]);

  const handleChange = (
    event: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = event.target;
    const key = name as keyof FormValues;
    setValues((prev) => ({ ...prev, [key]: value }));
    setErrors((prev) => (prev[key] ? { ...prev, [key]: undefined } : prev));
  };

  const handleBlur = (
    event: FocusEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = event.target;
    const key = name as keyof FormValues;
    const nextErrors = validate({ ...values, [key]: value });
    setErrors((prev) => ({ ...prev, [key]: nextErrors[key] }));
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors = validate(values);
    setErrors(nextErrors);
    const firstInvalid = fieldOrder.find((key) => nextErrors[key]);
    if (firstInvalid) {
      document.getElementById(firstInvalid)?.focus();
      return;
    }
    setSubmitted(true);
  };

  const resetForm = () => {
    setValues(emptyForm);
    setErrors({});
    setSubmitted(false);
  };

  const mailBody = [
    'Hello Freshness Cleaning Solutions,',
    '',
    `I would like a quote for ${values.service || 'cleaning services'}.`,
    '',
    `Name: ${values.fullName}`,
    `Email: ${values.email}`,
    `Phone: ${values.phone}`,
    `Postcode: ${values.postcode}`,
    `Property type: ${values.propertyType}`,
    `Preferred date: ${values.preferredDate || 'Flexible'}`,
    '',
    `Details: ${values.message}`,
  ].join('\n');

  const mailtoHref = `mailto:${EMAIL}?subject=${encodeURIComponent(
    `Cleaning quote enquiry – ${values.service || 'Cleaning services'}`,
  )}&body=${encodeURIComponent(mailBody)}`;

  const firstName = values.fullName.trim().split(/\s+/)[0] || 'there';

  return (
    <section id="contact" aria-labelledby="contact-heading" className="scroll-mt-24 bg-white py-20 sm:py-24 lg:py-28">
      <div className={container}>
        <SectionHeading
          id="contact-heading"
          eyebrow="Contact & Free Quote"
          title="Let's Talk About Your Space"
          description="Tell us what you need and we will help you find the right cleaning solution. Call, email or complete the form below."
        />

        <div className="mt-12 grid gap-8 lg:grid-cols-12 lg:gap-10">
          <Reveal className="min-w-0 lg:col-span-5">
            <div className="flex h-full flex-col overflow-hidden rounded-[2rem] bg-forest-950 p-7 text-white sm:p-9">
              <h3 className="text-2xl font-semibold tracking-tight">Contact Freshness Cleaning Solutions</h3>
              <p className="mt-3 leading-relaxed text-white/70">
                Speak to our team about domestic, commercial or short-term rental cleaning in London.
              </p>
              <ul className="mb-8 mt-8 space-y-5">
                <li className="flex gap-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-white/10 text-fresh-300">
                    <Phone className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-sm text-white/55">Call us</p>
                    <a
                      href={`tel:${PHONE_TEL}`}
                      className="mt-0.5 block text-lg font-semibold text-white transition-colors hover:text-fresh-300"
                    >
                      {PHONE_DISPLAY}
                    </a>
                  </div>
                </li>
                <li className="flex gap-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-white/10 text-fresh-300">
                    <Mail className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-sm text-white/55">Email us</p>
                    <a
                      href={`mailto:${EMAIL}`}
                      className="mt-0.5 block break-all text-base font-semibold text-white transition-colors hover:text-fresh-300"
                    >
                      {EMAIL}
                    </a>
                  </div>
                </li>
                <li className="flex gap-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-white/10 text-fresh-300">
                    <MapPin className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-sm text-white/55">Address</p>
                    <address className="mt-0.5 font-semibold not-italic leading-relaxed text-white">
                      {ADDRESS.line1}
                      <br />
                      {ADDRESS.line2}
                      <br />
                      {ADDRESS.city}, {ADDRESS.postcode}
                    </address>
                    <a
                      href={MAPS_URL}
                      target="_blank"
                      rel="noreferrer"
                      className="mt-1 inline-block text-sm font-medium text-fresh-300 underline-offset-4 hover:underline"
                    >
                      View on Google Maps
                    </a>
                    <p className="mt-1 text-xs leading-relaxed text-white/45">
                      Address as published publicly. Please confirm it when you book.
                    </p>
                  </div>
                </li>
              </ul>
              <div className="mt-auto rounded-2xl border border-white/10 bg-white/5 p-5">
                <p className="text-sm font-semibold text-white">Service area: London</p>
                <p className="mt-1 text-sm leading-relaxed text-white/65">
                  We provide domestic, commercial and Airbnb cleaning across London. Send your
                  postcode and we will confirm availability.
                </p>
              </div>
            </div>
          </Reveal>

          <Reveal delay={120} className="lg:col-span-7">
            <div className="rounded-[2rem] border border-forest-900/10 bg-cream p-6 shadow-[0_30px_60px_-40px_rgba(10,32,24,0.45)] sm:p-8">
              {submitted ? (
                <div role="status" aria-live="polite">
                  <div className="flex h-14 w-14 items-center justify-center rounded-full bg-fresh-100 text-fresh-700">
                    <CheckCircle2 className="h-7 w-7" aria-hidden="true" />
                  </div>
                  <h3 className="mt-5 text-2xl font-semibold tracking-tight text-forest-950">
                    Thank you, {firstName}.
                  </h3>
                  <p className="mt-3 leading-relaxed text-forest-900/70">
                    Your details are complete, but{' '}
                    <strong className="font-semibold text-forest-950">
                      this is a demonstration form
                    </strong>
                    . No enquiry has been sent or stored.
                  </p>

                  <dl className="mt-6 grid gap-x-6 gap-y-3 rounded-2xl border border-forest-900/10 bg-white p-5 text-sm sm:grid-cols-2">
                    <div>
                      <dt className="text-forest-900/50">Name</dt>
                      <dd className="mt-0.5 font-medium text-forest-950">{values.fullName}</dd>
                    </div>
                    <div>
                      <dt className="text-forest-900/50">Service</dt>
                      <dd className="mt-0.5 font-medium text-forest-950">{values.service}</dd>
                    </div>
                    <div>
                      <dt className="text-forest-900/50">Property type</dt>
                      <dd className="mt-0.5 font-medium text-forest-950">{values.propertyType}</dd>
                    </div>
                    <div>
                      <dt className="text-forest-900/50">Postcode</dt>
                      <dd className="mt-0.5 font-medium uppercase text-forest-950">{values.postcode}</dd>
                    </div>
                    <div>
                      <dt className="text-forest-900/50">Preferred date</dt>
                      <dd className="mt-0.5 font-medium text-forest-950">
                        {values.preferredDate || 'Flexible'}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-forest-900/50">Phone</dt>
                      <dd className="mt-0.5 font-medium text-forest-950">{values.phone}</dd>
                    </div>
                    <div className="sm:col-span-2">
                      <dt className="text-forest-900/50">Email</dt>
                      <dd className="mt-0.5 break-all font-medium text-forest-950">{values.email}</dd>
                    </div>
                    <div className="sm:col-span-2">
                      <dt className="text-forest-900/50">Message</dt>
                      <dd className="mt-0.5 whitespace-pre-line font-medium text-forest-950">
                        {values.message}
                      </dd>
                    </div>
                  </dl>

                  <p className="mt-6 text-sm leading-relaxed text-forest-900/70">
                    To send this enquiry to Freshness Cleaning Solutions now, call us or open a
                    ready-written email in your mail app:
                  </p>
                  <div className="mt-4 flex flex-col gap-3 sm:flex-row">
                    <a href={`tel:${PHONE_TEL}`} className={btnPrimary}>
                      <Phone className="h-4.5 w-4.5" aria-hidden="true" />
                      Call {PHONE_DISPLAY}
                    </a>
                    <a href={mailtoHref} className={btnDark}>
                      <Mail className="h-4.5 w-4.5" aria-hidden="true" />
                      Email your enquiry
                    </a>
                  </div>
                  <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm font-semibold text-forest-900">
                    <button
                      type="button"
                      onClick={() => setSubmitted(false)}
                      className="inline-flex items-center gap-1.5 underline-offset-4 hover:text-fresh-700 hover:underline"
                    >
                      <Pencil className="h-4 w-4" aria-hidden="true" />
                      Edit my details
                    </button>
                    <button
                      type="button"
                      onClick={resetForm}
                      className="underline-offset-4 hover:text-fresh-700 hover:underline"
                    >
                      Send another enquiry
                    </button>
                  </div>
                </div>
              ) : (
                <>
                  <div className="flex items-start gap-3 rounded-2xl border border-fresh-200 bg-fresh-50 px-4 py-3.5 text-sm leading-relaxed text-forest-900">
                    <Info className="mt-0.5 h-4.5 w-4.5 shrink-0 text-fresh-600" aria-hidden="true" />
                    <p>
                      <span className="font-semibold">Demo form.</span> This website is a design
                      concept, so your details are not sent or stored. To book now, call{' '}
                      <a
                        href={`tel:${PHONE_TEL}`}
                        className="font-semibold underline underline-offset-2 hover:text-fresh-700"
                      >
                        {PHONE_DISPLAY}
                      </a>{' '}
                      or email{' '}
                      <a
                        href={`mailto:${EMAIL}`}
                        className="break-all font-semibold underline underline-offset-2 hover:text-fresh-700"
                      >
                        {EMAIL}
                      </a>
                      .
                    </p>
                  </div>

                  <h3 className="mt-6 text-xl font-semibold text-forest-950">Request your free quote</h3>
                  <p className="mt-1 text-sm text-forest-900/60">
                    Fields marked with <span className="font-semibold text-fresh-600">*</span> are required.
                  </p>

                  <form noValidate onSubmit={handleSubmit} className="mt-6 grid gap-5 sm:grid-cols-2">
                    <FormField id="fullName" label="Full Name" error={errors.fullName}>
                      <input
                        id="fullName"
                        name="fullName"
                        type="text"
                        autoComplete="name"
                        placeholder="Jane Smith"
                        value={values.fullName}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        aria-required="true"
                        aria-invalid={Boolean(errors.fullName)}
                        aria-describedby={errors.fullName ? 'fullName-error' : undefined}
                        className={inputClass(Boolean(errors.fullName))}
                      />
                    </FormField>

                    <FormField id="email" label="Email Address" error={errors.email}>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        inputMode="email"
                        autoComplete="email"
                        placeholder="jane@example.com"
                        value={values.email}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        aria-required="true"
                        aria-invalid={Boolean(errors.email)}
                        aria-describedby={errors.email ? 'email-error' : undefined}
                        className={inputClass(Boolean(errors.email))}
                      />
                    </FormField>

                    <FormField id="phone" label="Phone Number" error={errors.phone}>
                      <input
                        id="phone"
                        name="phone"
                        type="tel"
                        inputMode="tel"
                        autoComplete="tel"
                        placeholder="07340 976 475"
                        value={values.phone}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        aria-required="true"
                        aria-invalid={Boolean(errors.phone)}
                        aria-describedby={errors.phone ? 'phone-error' : undefined}
                        className={inputClass(Boolean(errors.phone))}
                      />
                    </FormField>

                    <FormField id="postcode" label="Postcode" error={errors.postcode}>
                      <input
                        id="postcode"
                        name="postcode"
                        type="text"
                        autoComplete="postal-code"
                        placeholder="e.g. W5 4DW"
                        value={values.postcode}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        aria-required="true"
                        aria-invalid={Boolean(errors.postcode)}
                        aria-describedby={errors.postcode ? 'postcode-error' : undefined}
                        className={`${inputClass(Boolean(errors.postcode))} uppercase placeholder:normal-case`}
                      />
                    </FormField>

                    <FormField id="service" label="Cleaning Service" error={errors.service}>
                      <select
                        id="service"
                        name="service"
                        value={values.service}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        aria-required="true"
                        aria-invalid={Boolean(errors.service)}
                        aria-describedby={errors.service ? 'service-error' : undefined}
                        className={inputClass(Boolean(errors.service))}
                      >
                        <option value="">Select a cleaning service</option>
                        {serviceOptions.map((option) => (
                          <option key={option} value={option}>
                            {option}
                          </option>
                        ))}
                      </select>
                    </FormField>

                    <FormField id="propertyType" label="Property Type" error={errors.propertyType}>
                      <select
                        id="propertyType"
                        name="propertyType"
                        value={values.propertyType}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        aria-required="true"
                        aria-invalid={Boolean(errors.propertyType)}
                        aria-describedby={errors.propertyType ? 'propertyType-error' : undefined}
                        className={inputClass(Boolean(errors.propertyType))}
                      >
                        <option value="">Select property type</option>
                        {propertyTypes.map((option) => (
                          <option key={option} value={option}>
                            {option}
                          </option>
                        ))}
                      </select>
                    </FormField>

                    <FormField
                      id="preferredDate"
                      label="Preferred Date"
                      error={errors.preferredDate}
                      required={false}
                      className="sm:col-span-2"
                    >
                      <input
                        id="preferredDate"
                        name="preferredDate"
                        type="date"
                        min={todayISO()}
                        value={values.preferredDate}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        aria-invalid={Boolean(errors.preferredDate)}
                        aria-describedby={errors.preferredDate ? 'preferredDate-error' : undefined}
                        className={inputClass(Boolean(errors.preferredDate))}
                      />
                    </FormField>

                    <FormField
                      id="message"
                      label="Message"
                      error={errors.message}
                      className="sm:col-span-2"
                    >
                      <textarea
                        id="message"
                        name="message"
                        rows={4}
                        placeholder="Tell us about your property, the cleaning you need and any preferred times."
                        value={values.message}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        aria-required="true"
                        aria-invalid={Boolean(errors.message)}
                        aria-describedby={errors.message ? 'message-error' : undefined}
                        className={`${inputClass(Boolean(errors.message))} resize-y`}
                      />
                    </FormField>

                    <div className="sm:col-span-2">
                      <button type="submit" className={`${btnPrimary} w-full sm:w-auto`}>
                        Get My Free Quote
                        <ArrowRight className="h-4.5 w-4.5" aria-hidden="true" />
                      </button>
                      <p className="mt-3 text-xs leading-relaxed text-forest-900/55">
                        This demo form checks your details in the browser only. Nothing is sent or
                        stored.
                      </p>
                    </div>
                  </form>
                </>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
