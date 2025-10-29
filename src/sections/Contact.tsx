import { ChangeEvent, FormEvent, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import SectionHeading from '../components/SectionHeading';
import ScrollReveal from '../components/ScrollReveal';
import { useToast } from '../components/ToastContext';

type FormState = {
  name: string;
  email: string;
  phone: string;
  address: string;
  preferredDate: string;
  message: string;
};

const initialState: FormState = {
  name: '',
  email: '',
  phone: '',
  address: '',
  preferredDate: '',
  message: ''
};

const Contact = () => {
  const [form, setForm] = useState<FormState>(initialState);
  const [errors, setErrors] = useState<Partial<FormState>>({});
  const [submitting, setSubmitting] = useState(false);
  const { addToast } = useToast();
  const shouldReduceMotion = useReducedMotion();

  const validate = (values: FormState) => {
    const nextErrors: Partial<FormState> = {};

    if (!values.name.trim()) {
      nextErrors.name = 'Please share your name.';
    }
    if (!values.email.trim()) {
      nextErrors.email = 'An email address helps us follow up quickly.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) {
      nextErrors.email = 'That email address looks off—mind double-checking?';
    }
    if (!values.phone.trim()) {
      nextErrors.phone = 'A phone number lets us confirm appointment details.';
    } else if (!/^[\d()+\-\s]{7,}$/.test(values.phone)) {
      nextErrors.phone = 'Include at least 7 digits so we can dial you.';
    }
    if (!values.address.trim()) {
      nextErrors.address = 'Let us know where we\'ll be cleaning.';
    }
    if (!values.preferredDate.trim()) {
      nextErrors.preferredDate = 'Share a preferred date so we can check availability.';
    }
    if (!values.message.trim()) {
      nextErrors.message = 'Tell us about your space or cleaning priorities.';
    }

    return nextErrors;
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors = validate(form);

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      return;
    }

    setSubmitting(true);
    const schedule = typeof window !== 'undefined' ? window.setTimeout : setTimeout;
    schedule(() => {
      setSubmitting(false);
      setForm(initialState);
      addToast('Thank you! We\'ll be in touch within one business day.', 'success');
    }, 800);
  };

  const handleChange = (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof FormState]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[name as keyof FormState];
        return next;
      });
    }
  };

  return (
    <section id="contact" className="bg-[#E9F8EF]/60 border-t border-emerald-900/10 py-20 md:py-24">
      <div className="mx-auto max-w-6xl px-4 md:px-8">
        <SectionHeading
          eyebrow="Contact"
          title="Ready for a spotless space?"
          description="Share a few details and our scheduling concierge will confirm your quote within one business day."
        />
        <div className="mt-12 grid gap-10 lg:grid-cols-[1fr,1fr]">
          <ScrollReveal className="relative overflow-hidden rounded-2xl border border-[#D1E7DD] bg-white p-8 text-[#0F5132] shadow-[0_8px_24px_rgba(16,89,70,0.06)]">
            <span className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(233,248,239,0.18),transparent)]" aria-hidden />
            <div className="relative">
              <h3 className="text-xl font-semibold">What to expect next</h3>
              <div className="mt-6 flex flex-wrap gap-3 text-sm text-[#0F5132]/80">
                <span className="rounded-full bg-[#E9F8EF] px-4 py-2 font-semibold text-[#0F5132]">Quick call to confirm details</span>
                <span className="rounded-full bg-[#FFE8D6] px-4 py-2 font-semibold text-[#0F5132]">Tailored quote + add-ons</span>
                <span className="rounded-full bg-[#FFF5CC] px-4 py-2 font-semibold text-[#0F5132]">Welcome packet & prep tips</span>
              </div>
              <div className="mt-8 space-y-2 text-sm text-[#0F5132]/70">
                <div>
                  <strong className="text-[#0F5132]">Phone:</strong> (555) 014-0450
                </div>
                <div>
                  <strong className="text-[#0F5132]">Email:</strong> hello@nelliescleaning.co
                </div>
                <div>
                  <strong className="text-[#0F5132]">Hours:</strong> Mon–Sat, 8am–6pm
                </div>
              </div>
            </div>
          </ScrollReveal>
          <motion.form
            className="relative overflow-hidden rounded-2xl border border-[#D1E7DD] bg-white p-8 text-[#0F5132] shadow-[0_8px_24px_rgba(16,89,70,0.06)]"
            onSubmit={handleSubmit}
            initial={shouldReduceMotion ? undefined : { opacity: 0, y: 32 }}
            whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.5 }}
            noValidate
          >
            <span className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(255,232,214,0.12),transparent)]" aria-hidden />
            <div className="relative grid gap-6 md:grid-cols-2">
              <div>
                <label htmlFor="name" className="text-sm font-semibold">
                  Name
                </label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  value={form.name}
                  onChange={handleChange}
                  className="mt-2 w-full rounded-lg border border-[#D1E7DD] bg-white px-4 py-3 text-sm text-[#0F5132] focus:border-[#198754] focus:outline-none focus:ring-2 focus:ring-[#198754]/30"
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={errors.name ? 'name-error' : undefined}
                />
                {errors.name ? (
                  <p id="name-error" className="mt-2 text-xs text-red-600">
                    {errors.name}
                  </p>
                ) : null}
              </div>
              <div>
                <label htmlFor="email" className="text-sm font-semibold">
                  Email
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  value={form.email}
                  onChange={handleChange}
                  className="mt-2 w-full rounded-lg border border-[#D1E7DD] bg-white px-4 py-3 text-sm text-[#0F5132] focus:border-[#198754] focus:outline-none focus:ring-2 focus:ring-[#198754]/30"
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={errors.email ? 'email-error' : undefined}
                />
                {errors.email ? (
                  <p id="email-error" className="mt-2 text-xs text-red-600">
                    {errors.email}
                  </p>
                ) : null}
              </div>
              <div>
                <label htmlFor="phone" className="text-sm font-semibold">
                  Phone
                </label>
                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  autoComplete="tel"
                  value={form.phone}
                  onChange={handleChange}
                  className="mt-2 w-full rounded-lg border border-[#D1E7DD] bg-white px-4 py-3 text-sm text-[#0F5132] focus:border-[#198754] focus:outline-none focus:ring-2 focus:ring-[#198754]/30"
                  aria-invalid={Boolean(errors.phone)}
                  aria-describedby={errors.phone ? 'phone-error' : undefined}
                />
                {errors.phone ? (
                  <p id="phone-error" className="mt-2 text-xs text-red-600">
                    {errors.phone}
                  </p>
                ) : null}
              </div>
              <div>
                <label htmlFor="preferredDate" className="text-sm font-semibold">
                  Preferred Date
                </label>
                <input
                  id="preferredDate"
                  name="preferredDate"
                  type="date"
                  value={form.preferredDate}
                  onChange={handleChange}
                  className="mt-2 w-full rounded-lg border border-[#D1E7DD] bg-white px-4 py-3 text-sm text-[#0F5132] focus:border-[#198754] focus:outline-none focus:ring-2 focus:ring-[#198754]/30"
                  aria-invalid={Boolean(errors.preferredDate)}
                  aria-describedby={errors.preferredDate ? 'preferredDate-error' : undefined}
                />
                {errors.preferredDate ? (
                  <p id="preferredDate-error" className="mt-2 text-xs text-red-600">
                    {errors.preferredDate}
                  </p>
                ) : null}
              </div>
              <div className="md:col-span-2">
                <label htmlFor="address" className="text-sm font-semibold">
                  Service Address
                </label>
                <input
                  id="address"
                  name="address"
                  type="text"
                  autoComplete="street-address"
                  value={form.address}
                  onChange={handleChange}
                  className="mt-2 w-full rounded-lg border border-[#D1E7DD] bg-white px-4 py-3 text-sm text-[#0F5132] focus:border-[#198754] focus:outline-none focus:ring-2 focus:ring-[#198754]/30"
                  aria-invalid={Boolean(errors.address)}
                  aria-describedby={errors.address ? 'address-error' : undefined}
                />
                {errors.address ? (
                  <p id="address-error" className="mt-2 text-xs text-red-600">
                    {errors.address}
                  </p>
                ) : null}
              </div>
              <div className="md:col-span-2">
                <label htmlFor="message" className="text-sm font-semibold">
                  Tell us about your space
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={4}
                  value={form.message}
                  onChange={handleChange}
                  className="mt-2 w-full rounded-lg border border-[#D1E7DD] bg-white px-4 py-3 text-sm text-[#0F5132] focus:border-[#198754] focus:outline-none focus:ring-2 focus:ring-[#198754]/30"
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? 'message-error' : undefined}
                />
                {errors.message ? (
                  <p id="message-error" className="mt-2 text-xs text-red-600">
                    {errors.message}
                  </p>
                ) : null}
              </div>
            </div>
            <button
              type="submit"
              className="mt-8 inline-flex w-full items-center justify-center rounded-full bg-[#198754] px-6 py-3 text-sm font-semibold text-white shadow-card transition hover:bg-[#166f45] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#198754] focus-visible:ring-offset-2 focus-visible:ring-offset-white disabled:cursor-not-allowed disabled:opacity-70"
              disabled={submitting}
            >
              {submitting ? 'Sending…' : 'Submit Quote Request'}
            </button>
          </motion.form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
