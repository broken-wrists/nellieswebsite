import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import SectionHeading from '../components/SectionHeading';

const faqs = [
  {
    question: 'Do I need to be home during the cleaning?',
    answer:
      'It’s entirely up to you. Most clients provide secure access via smart lock or keypad. We’ll text when your Pro is on the way and when we lock up.'
  },
  {
    question: 'Can I customize the cleaning checklist?',
    answer:
      'Absolutely. We start with our proven checklist, then tailor tasks around your space, surfaces, and preferences—including scent-free or pet-safe requests.'
  },
  {
    question: 'What if I need to reschedule?',
    answer:
      'We kindly request 24 hours notice. Life happens—just reach out and we’ll find a new slot that works for you within the same week whenever possible.'
  },
  {
    question: 'Do you bring supplies and equipment?',
    answer:
      'Yes. We arrive with hospital-grade microfiber, HEPA vacuums, and curated eco-friendly products. If you prefer we use your supplies, just let us know.'
  }
];

const FAQ = () => {
  const [openItems, setOpenItems] = useState<number[]>([0]);
  const shouldReduceMotion = useReducedMotion();

  const toggleItem = (index: number) => {
    setOpenItems((prev) =>
      prev.includes(index) ? prev.filter((item) => item !== index) : [...prev, index]
    );
  };

  return (
    <section id="faq" className="bg-white border-t border-emerald-900/10 py-20 md:py-24">
      <div className="mx-auto max-w-5xl px-4 md:px-8">
        <SectionHeading eyebrow="FAQs" title="Answers before we arrive" />
        <div className="mt-10 space-y-4">
          {faqs.map((faq, idx) => {
            const isOpen = openItems.includes(idx);
            return (
              <div
                key={faq.question}
                className="relative overflow-hidden rounded-2xl border border-[#D1E7DD] bg-white shadow-[0_8px_24px_rgba(16,89,70,0.06)]"
              >
                <span
                  className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(255,232,214,0.12),transparent)]"
                  aria-hidden
                />
                <button
                  type="button"
                  onClick={() => toggleItem(idx)}
                  className="relative flex w-full items-center justify-between gap-6 rounded-2xl px-6 py-5 text-left text-[#0F5132] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#198754] focus-visible:ring-offset-2 focus-visible:ring-offset-white"
                  aria-expanded={isOpen}
                >
                  <span className="text-base font-semibold md:text-lg">{faq.question}</span>
                  <span className="text-2xl text-[#198754]">{isOpen ? '−' : '+'}</span>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen ? (
                    <motion.div
                      key="content"
                      initial={shouldReduceMotion ? false : { height: 0, opacity: 0 }}
                      animate={shouldReduceMotion ? undefined : { height: 'auto', opacity: 1 }}
                      exit={shouldReduceMotion ? undefined : { height: 0, opacity: 0 }}
                      transition={{ duration: shouldReduceMotion ? 0 : 0.35 }}
                      className="px-6 pb-6 text-sm text-[#0F5132]/75 md:text-base"
                    >
                      {faq.answer}
                    </motion.div>
                  ) : null}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default FAQ;
