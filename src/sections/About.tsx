import { motion, useReducedMotion } from 'framer-motion';
import SectionHeading from '../components/SectionHeading';
import ScrollReveal from '../components/ScrollReveal';
import portrait from '../assets/nellie-placeholder.svg';

const About = () => {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section id="about" className="bg-[#E9F8EF]/60 border-t border-emerald-900/10 py-20 md:py-24">
      <div className="mx-auto max-w-6xl px-4 md:px-8">
        <ScrollReveal delay={0.05}>
          <div className="grid gap-8 rounded-3xl border border-[#D1E7DD] bg-white p-8 shadow-[0_8px_24px_rgba(16,89,70,0.06)] md:grid-cols-[auto,1fr] md:items-center">
            <motion.img
              src={portrait}
              alt="Portrait placeholder of Nellie, owner of Nellie’s Cleaning Co."
              className="mx-auto h-auto w-28 rounded-2xl border border-[#D1E7DD] bg-white p-3 shadow-[0_6px_18px_rgba(16,89,70,0.08)] md:mx-auto md:w-36"
              initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.9 }}
              whileInView={shouldReduceMotion ? undefined : { opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.6 }}
            />
            <div>
              <SectionHeading
                eyebrow="Meet Nellie"
                title="The heart behind the sparkle"
                description="From boutique hotels to bustling family homes, Nellie has cleaned it all—and built a trusted team that shares her meticulous standards."
              />
              <div className="mt-6 space-y-4 text-sm text-[#0F5132]/75 md:text-base">
                <p>
                  “I started Nellie’s Cleaning Co. after noticing how hard it was to find dependable cleaners who took the time to understand each
                  client. We combine professional-grade training with a cheerful, human touch.”
                </p>
                <p>
                  Nellie oversees every onboarding, curates eco-friendly supply kits, and checks in after visits to ensure gleaming results. When
                  she isn’t polishing chrome fixtures, you’ll find her tending to a community garden or volunteering pet-friendly cleanups.
                </p>
                <p className="font-semibold text-[#0F5132]">
                  Your space deserves consistent care. We’re honored to earn your trust—one sparkling counter at a time.
                </p>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
};

export default About;
