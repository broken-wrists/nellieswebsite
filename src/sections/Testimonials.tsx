import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import SectionHeading from '../components/SectionHeading';

type Testimonial = {
  quote: string;
  name: string;
  role: string;
};

const testimonials: Testimonial[] = [
  {
    quote: 'Our home has never felt so peaceful. Nellie’s team arrives on time, brings their own eco products, and leaves everything spotless.',
    name: 'Leah M.',
    role: 'Busy mom of three'
  },
  {
    quote: 'From the first walk-through to the follow-up, the communication and detail were top-notch. Clients comment on how fresh our office feels.',
    name: 'Derek S.',
    role: 'Coworking space manager'
  },
  {
    quote: 'We booked move-out cleaning in a pinch. Appliances, walls, even the balcony railings were immaculate—it helped us recover the full deposit.',
    name: 'Priya & Sam',
    role: 'Recent movers'
  }
];

const Testimonials = () => {
  const [index, setIndex] = useState(0);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    if (shouldReduceMotion) {
      return;
    }
    const interval = window.setInterval(() => {
      setIndex((prev) => (prev + 1) % testimonials.length);
    }, 6000);
    return () => window.clearInterval(interval);
  }, [shouldReduceMotion]);

  const goTo = (direction: number) => {
    setIndex((prev) => {
      const next = (prev + direction + testimonials.length) % testimonials.length;
      return next;
    });
  };

  return (
    <section id="testimonials" className="bg-white border-t border-emerald-900/10 py-20 md:py-24">
      <div className="mx-auto max-w-6xl px-4 md:px-8">
        <SectionHeading
          eyebrow="Testimonials"
          title="Neighbors who love the Nellie sparkle"
          description="We treat every home with boutique-level care. Here’s what clients say after their first (and fiftieth) clean."
        />
        <div className="relative mt-12 overflow-hidden rounded-2xl border border-[#D1E7DD] bg-white p-10 shadow-[0_8px_24px_rgba(16,89,70,0.06)]">
          <span className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(255,232,214,0.12),transparent)]" aria-hidden />
          <div className="relative">
            <AnimatePresence mode="wait">
              <motion.blockquote
                key={index}
                initial={{ opacity: 0, x: 40 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -40 }}
                transition={{ duration: shouldReduceMotion ? 0 : 0.5 }}
                className="space-y-6 text-[#0F5132]"
              >
                <p className="text-lg italic leading-relaxed md:text-xl">“{testimonials[index].quote}”</p>
                <footer>
                  <div className="text-base font-semibold">{testimonials[index].name}</div>
                  <div className="text-sm text-[#0F5132]/70">{testimonials[index].role}</div>
                </footer>
              </motion.blockquote>
            </AnimatePresence>
            <div className="mt-8 flex items-center justify-between text-sm">
              <div className="flex gap-2">
                {testimonials.map((_, dotIndex) => (
                  <button
                    key={_.name}
                    type="button"
                    onClick={() => setIndex(dotIndex)}
                    className={`h-2.5 w-8 rounded-full transition ${
                      index === dotIndex ? 'bg-[#0F5132]' : 'bg-primaryLight/80'
                    }`}
                    aria-label={`View testimonial ${dotIndex + 1}`}
                    aria-pressed={index === dotIndex}
                  />
                ))}
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => goTo(-1)}
                  className="rounded-full border border-[#198754]/40 px-4 py-2 font-semibold text-[#0F5132] transition hover:border-[#198754]/60 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#198754] focus-visible:ring-offset-2 focus-visible:ring-offset-white"
                >
                  Prev
                </button>
                <button
                  type="button"
                  onClick={() => goTo(1)}
                  className="rounded-full border border-[#198754]/40 px-4 py-2 font-semibold text-[#0F5132] transition hover:border-[#198754]/60 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#198754] focus-visible:ring-offset-2 focus-visible:ring-offset-white"
                >
                  Next
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
