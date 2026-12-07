import { FormEvent, RefObject, useEffect, useState } from 'react';
import { AlertCircle, Check, Copy, Send } from 'lucide-react';

export type InquiryProjectType =
  | 'Web Application'
  | 'Marketing Site'
  | 'Design System'
  | 'Frontend Consulting';

interface ContactSectionProps {
  nameInputRef: RefObject<HTMLInputElement | null>;
  suggestedSubject: string | null;
  onClearSuggestedSubject: () => void;
}

interface FormValues {
  name: string;
  email: string;
  projectType: InquiryProjectType;
  budget: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

interface SubmittedReceipt {
  referenceId: string;
  name: string;
  email: string;
  projectType: InquiryProjectType;
  budget: string;
  submittedAt: string;
}

const PROJECT_TYPES: InquiryProjectType[] = [
  'Web Application',
  'Marketing Site',
  'Design System',
  'Frontend Consulting',
];

const BUDGET_RANGES = ['Under $5k', '$5k – $15k', '$15k – $30k', '$30k+'];

const MAX_MESSAGE_LENGTH = 1000;

export default function ContactSection({
  nameInputRef,
  suggestedSubject,
  onClearSuggestedSubject,
}: ContactSectionProps) {
  const [values, setValues] = useState<FormValues>({
    name: '',
    email: '',
    projectType: 'Web Application',
    budget: '$5k – $15k',
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [receipt, setReceipt] = useState<SubmittedReceipt | null>(null);
  const [copiedEmail, setCopiedEmail] = useState(false);

  useEffect(() => {
    if (suggestedSubject) {
      setReceipt(null);
      setValues((prev) => ({
        ...prev,
        message: `Hi Abishek — I'd love to discuss a project similar to ${suggestedSubject}.`,
      }));
      onClearSuggestedSubject();
    }
  }, [suggestedSubject, onClearSuggestedSubject]);

  const validate = (formValues: FormValues): FormErrors => {
    const nextErrors: FormErrors = {};

    if (!formValues.name.trim() || formValues.name.trim().length < 2) {
      nextErrors.name = 'Please enter your name (at least 2 characters).';
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formValues.email.trim() || !emailRegex.test(formValues.email.trim())) {
      nextErrors.email = 'Please provide a valid email address.';
    }

    if (!formValues.message.trim() || formValues.message.trim().length < 15) {
      nextErrors.message = 'Please share a few details about your project (at least 15 characters).';
    }

    return nextErrors;
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validate(values);

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    setIsSubmitting(true);

    window.setTimeout(() => {
      const code = Math.floor(1000 + Math.random() * 9000);
      setReceipt({
        referenceId: `AS-${code}`,
        name: values.name.trim(),
        email: values.email.trim(),
        projectType: values.projectType,
        budget: values.budget,
        submittedAt: new Date().toLocaleTimeString([], {
          hour: '2-digit',
          minute: '2-digit',
        }),
      });
      setIsSubmitting(false);
    }, 400);
  };

  const handleReset = () => {
    setReceipt(null);
    setErrors({});
    setValues({
      name: '',
      email: '',
      projectType: 'Web Application',
      budget: '$5k – $15k',
      message: '',
    });
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText('hello@abisheks.dev');
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      setCopiedEmail(false);
    }
  };

  return (
    <section id="contact" className="bg-[#FAFAFA] py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="flex flex-col justify-between lg:col-span-5">
            <div>
              <p className="text-sm font-medium text-[#2563EB]">Contact</p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#09090B] sm:text-4xl [text-wrap:balance]">
                Have a product or site in mind? Let&rsquo;s build it.
              </h2>
              <p className="mt-4 max-w-md text-[15px] leading-relaxed text-zinc-600">
                Available for select product design, frontend engineering, and design system
                engagements. I respond to all inquiries within one business day.
              </p>

              <div className="mt-8 space-y-5 border-t border-zinc-200 pt-8">
                <div>
                  <p className="text-xs font-medium text-zinc-500">Direct Email</p>
                  <div className="mt-1.5 flex flex-wrap items-center gap-3">
                    <a
                      href="mailto:hello@abisheks.dev"
                      className="font-display text-lg font-semibold text-[#09090B] transition-colors hover:text-[#2563EB]"
                    >
                      hello@abisheks.dev
                    </a>
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      className="inline-flex min-h-[32px] items-center gap-1.5 rounded-md border border-zinc-200 bg-white px-2.5 py-1 text-xs font-medium text-zinc-700 transition-colors hover:border-zinc-300 hover:text-[#09090B] cursor-pointer"
                    >
                      {copiedEmail ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-emerald-600" aria-hidden="true" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5 text-zinc-500" aria-hidden="true" />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>

                <div>
                  <p className="text-xs font-medium text-zinc-500">Location &amp; Hours</p>
                  <p className="mt-1 text-sm font-medium text-[#09090B]">
                    Seattle, WA · Remote Worldwide (PST / UTC-8)
                  </p>
                </div>

                <div>
                  <p className="text-xs font-medium text-zinc-500">Profiles</p>
                  <div className="mt-2 flex items-center gap-5 text-sm font-medium text-zinc-700">
                    <a
                      href="https://github.com"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="transition-colors hover:text-[#2563EB]"
                    >
                      GitHub
                    </a>
                    <a
                      href="https://linkedin.com"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="transition-colors hover:text-[#2563EB]"
                    >
                      LinkedIn
                    </a>
                    <a
                      href="https://dribbble.com"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="transition-colors hover:text-[#2563EB]"
                    >
                      Dribbble
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-zinc-200 bg-white p-6 sm:p-8">
              {receipt ? (
                <div role="status" aria-live="polite" className="space-y-6 py-4">
                  <div className="flex items-start gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-emerald-50 text-emerald-700">
                      <Check className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="font-mono text-xs font-medium text-zinc-500 tabular-nums">
                        Reference {receipt.referenceId} · Received at {receipt.submittedAt}
                      </p>
                      <h3 className="mt-1 font-display text-2xl font-bold text-[#09090B]">
                        Message sent, {receipt.name}.
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-zinc-600">
                        Thank you for reaching out. A confirmation summary has been recorded for{' '}
                        <span className="font-medium text-[#09090B]">{receipt.email}</span>.
                      </p>
                    </div>
                  </div>

                  <dl className="grid grid-cols-1 gap-4 rounded-xl border border-zinc-200 bg-[#FAFAFA] p-5 sm:grid-cols-2">
                    <div>
                      <dt className="text-xs font-medium text-zinc-500">Project Scope</dt>
                      <dd className="mt-1 text-sm font-semibold text-[#09090B]">
                        {receipt.projectType}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs font-medium text-zinc-500">Estimated Budget</dt>
                      <dd className="mt-1 font-mono text-sm font-semibold text-[#09090B] tabular-nums">
                        {receipt.budget}
                      </dd>
                    </div>
                  </dl>

                  <button
                    type="button"
                    onClick={handleReset}
                    className="inline-flex min-h-[44px] items-center justify-center rounded-lg border border-zinc-300 bg-white px-5 py-2.5 text-sm font-semibold text-[#09090B] transition-colors hover:bg-zinc-50 cursor-pointer"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-6">
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-sm font-medium text-[#09090B]"
                      >
                        Full Name
                      </label>
                      <input
                        ref={nameInputRef}
                        id="contact-name"
                        name="name"
                        type="text"
                        autoComplete="name"
                        placeholder="Alex Rivera"
                        value={values.name}
                        onChange={(e) => {
                          setValues((prev) => ({ ...prev, name: e.target.value }));
                          if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                        }}
                        aria-invalid={Boolean(errors.name)}
                        aria-describedby={errors.name ? 'contact-name-error' : undefined}
                        className={`mt-2 block w-full rounded-lg border bg-[#FAFAFA] px-3.5 py-2.5 text-sm text-[#09090B] placeholder:text-zinc-400 transition-colors focus:bg-white focus:outline-none ${
                          errors.name
                            ? 'border-rose-500 focus:border-rose-600'
                            : 'border-zinc-200 focus:border-[#2563EB]'
                        }`}
                      />
                      {errors.name && (
                        <p
                          id="contact-name-error"
                          className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-rose-600"
                        >
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          <span>{errors.name}</span>
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-sm font-medium text-[#09090B]"
                      >
                        Email Address
                      </label>
                      <input
                        id="contact-email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        placeholder="alex@company.com"
                        value={values.email}
                        onChange={(e) => {
                          setValues((prev) => ({ ...prev, email: e.target.value }));
                          if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                        }}
                        aria-invalid={Boolean(errors.email)}
                        aria-describedby={errors.email ? 'contact-email-error' : undefined}
                        className={`mt-2 block w-full rounded-lg border bg-[#FAFAFA] px-3.5 py-2.5 text-sm text-[#09090B] placeholder:text-zinc-400 transition-colors focus:bg-white focus:outline-none ${
                          errors.email
                            ? 'border-rose-500 focus:border-rose-600'
                            : 'border-zinc-200 focus:border-[#2563EB]'
                        }`}
                      />
                      {errors.email && (
                        <p
                          id="contact-email-error"
                          className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-rose-600"
                        >
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          <span>{errors.email}</span>
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <span className="block text-sm font-medium text-[#09090B]">Project Type</span>
                    <div className="mt-2 grid grid-cols-2 gap-2 sm:grid-cols-4">
                      {PROJECT_TYPES.map((type) => {
                        const isSelected = values.projectType === type;
                        return (
                          <button
                            key={type}
                            type="button"
                            onClick={() => setValues((prev) => ({ ...prev, projectType: type }))}
                            aria-pressed={isSelected}
                            className={`min-h-[40px] rounded-lg border px-3 py-2 text-xs font-semibold transition-colors cursor-pointer ${
                              isSelected
                                ? 'border-[#2563EB] bg-[#2563EB]/8 text-[#2563EB]'
                                : 'border-zinc-200 bg-[#FAFAFA] text-zinc-600 hover:border-zinc-300 hover:text-[#09090B]'
                            }`}
                          >
                            {type}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-budget"
                      className="block text-sm font-medium text-[#09090B]"
                    >
                      Estimated Budget
                    </label>
                    <select
                      id="contact-budget"
                      name="budget"
                      value={values.budget}
                      onChange={(e) => setValues((prev) => ({ ...prev, budget: e.target.value }))}
                      className="mt-2 block w-full rounded-lg border border-zinc-200 bg-[#FAFAFA] px-3.5 py-2.5 text-sm text-[#09090B] transition-colors focus:border-[#2563EB] focus:bg-white focus:outline-none"
                    >
                      {BUDGET_RANGES.map((range) => (
                        <option key={range} value={range}>
                          {range}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <div className="flex items-center justify-between">
                      <label
                        htmlFor="contact-message"
                        className="block text-sm font-medium text-[#09090B]"
                      >
                        Project Details
                      </label>
                      <span className="font-mono text-xs text-zinc-400 tabular-nums">
                        {values.message.length}/{MAX_MESSAGE_LENGTH}
                      </span>
                    </div>
                    <textarea
                      id="contact-message"
                      name="message"
                      rows={5}
                      maxLength={MAX_MESSAGE_LENGTH}
                      placeholder="Share your goals, timeline, and links to any existing product or design files..."
                      value={values.message}
                      onChange={(e) => {
                        setValues((prev) => ({ ...prev, message: e.target.value }));
                        if (errors.message) setErrors((prev) => ({ ...prev, message: undefined }));
                      }}
                      aria-invalid={Boolean(errors.message)}
                      aria-describedby={errors.message ? 'contact-message-error' : undefined}
                      className={`mt-2 block w-full resize-y rounded-lg border bg-[#FAFAFA] px-3.5 py-2.5 text-sm leading-relaxed text-[#09090B] placeholder:text-zinc-400 transition-colors focus:bg-white focus:outline-none ${
                        errors.message
                          ? 'border-rose-500 focus:border-rose-600'
                          : 'border-zinc-200 focus:border-[#2563EB]'
                      }`}
                    />
                    {errors.message && (
                      <p
                        id="contact-message-error"
                        className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-rose-600"
                      >
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.message}</span>
                      </p>
                    )}
                  </div>

                  <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:items-center sm:justify-between">
                    <p className="text-xs text-zinc-500">
                      All fields validated locally before submission.
                    </p>
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-[#2563EB] px-6 py-2.5 text-sm font-semibold text-white whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#1D4ED8] disabled:cursor-not-allowed disabled:opacity-60 cursor-pointer"
                    >
                      <span>{isSubmitting ? 'Sending...' : 'Send Message'}</span>
                      <Send className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
