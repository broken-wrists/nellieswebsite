import { motion, useReducedMotion } from 'framer-motion';
import CTAButton from '../components/CTAButton';

const Hero = () => {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="hero"
      className="relative overflow-hidden bg-[radial-gradient(120%_120%_at_0%_0%,#E9F8EF_0%,#F7FFFA_45%,#E9F8EF_100%)]"
    >
      <motion.div
        className="pointer-events-none absolute -top-24 right-0 h-80 w-80 rounded-full bg-[#FFE8D6]/50 blur-3xl"
        initial={shouldReduceMotion ? undefined : { opacity: 0, scale: 0.5 }}
        animate={shouldReduceMotion ? undefined : { opacity: 1, scale: 1 }}
        transition={{ duration: 1.2 }}
        aria-hidden
      />
      <motion.div
        className="pointer-events-none absolute bottom-0 left-[-10%] h-72 w-72 rounded-full bg-[#E9F8EF]/70 blur-3xl"
        initial={shouldReduceMotion ? undefined : { opacity: 0, scale: 0.6 }}
        animate={shouldReduceMotion ? undefined : { opacity: 1, scale: 1 }}
        transition={{ duration: 1.1, delay: 0.1 }}
        aria-hidden
      />
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 py-16 md:grid-cols-[1.1fr,0.9fr] md:px-8 lg:py-24">
        <div className="relative space-y-6">
          <motion.h1
            className="text-4xl font-bold tracking-tight text-primaryDark sm:text-5xl lg:text-6xl"
            initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
            animate={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: shouldReduceMotion ? 0 : 0.05 }}
          >
            Sparkling spaces. Happy faces.
          </motion.h1>
          <motion.p
            className="text-base text-primaryDark/80 sm:text-lg"
            initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
            animate={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: shouldReduceMotion ? 0 : 0.1 }}
          >
            Nellie&apos;s Cleaning Co. delivers meticulous, eco-minded cleaning for homes, apartments, and offices. Relax—we&apos;ll handle
            the sparkle so you can enjoy the shine.
          </motion.p>
          <motion.div
            className="flex flex-row flex-wrap items-center gap-3"
            initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
            animate={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: shouldReduceMotion ? 0 : 0.15 }}
          >
            <CTAButton href="#contact">Get a Free Quote</CTAButton>
            <CTAButton href="#contact" variant="secondary">
              Book a Cleaning
            </CTAButton>
          </motion.div>
          <motion.dl
            className="grid grid-cols-2 gap-4 text-sm text-primaryDark/70 sm:grid-cols-4"
            initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
            animate={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: shouldReduceMotion ? 0 : 0.2 }}
          >
            <div>
              <dt className="font-semibold text-primaryDark">4.9 ★ average</dt>
              <dd>Across 200+ reviews</dd>
            </div>
            <div>
              <dt className="font-semibold text-primaryDark">Trusted pros</dt>
              <dd>Vetted, rated, and friendly</dd>
            </div>
            <div>
              <dt className="font-semibold text-primaryDark">Eco products</dt>
              <dd>Safe for kids &amp; pets</dd>
            </div>
            <div>
              <dt className="font-semibold text-primaryDark">Flexible</dt>
              <dd>One-time or recurring</dd>
            </div>
          </motion.dl>
        </div>
        <div className="relative">
          <div className="absolute -left-10 -top-12 h-32 w-32 rounded-full bg-[#FFE8D6]/60 blur-2xl" aria-hidden />
          <div className="absolute -bottom-12 -right-8 h-44 w-44 rounded-full bg-[#E9F8EF]/70 blur-2xl" aria-hidden />
          <div className="gradient-border relative overflow-hidden rounded-3xl bg-white/70 p-1 shadow-[0_8px_24px_rgba(0,0,0,0.08)]">
            <div className="relative rounded-3xl bg-white/85 px-6 py-8 sm:px-8">
              <motion.div
                className="inline-flex w-max items-center gap-3 rounded-full bg-[#FFF5CC] px-4 py-2 text-xs font-semibold uppercase tracking-[0.3em] text-[#0F5132]"
                initial={shouldReduceMotion ? false : { opacity: 0, x: 24 }}
                animate={shouldReduceMotion ? undefined : { opacity: 1, x: 0 }}
                transition={{ duration: 0.5 }}
              >
                <span aria-hidden>✨</span> Nellie&apos;s Care Promise
              </motion.div>
              <motion.div
                className="mt-6 grid gap-4 rounded-3xl bg-[radial-gradient(120%_120%_at_15%_0%,rgba(255,245,204,0.45),rgba(233,248,239,0.85))] p-6 text-[#0F5132] shadow-[0_8px_24px_rgba(0,0,0,0.06)]"
                initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
                animate={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: shouldReduceMotion ? 0 : 0.05 }}
              >
                <div className="grid gap-4 text-sm">
                  <div className="flex items-start gap-3 rounded-2xl bg-[#E9F8EF] p-3 shadow-inner">
                    <span className="text-xl text-[#2CA58D]" aria-hidden>
                      🌿
                    </span>
                    <div>
                      <p className="font-semibold">Eco-safe products</p>
                      <p className="text-[#0F5132]/75">Plant-powered supplies safe for kids &amp; pets.</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3 rounded-2xl bg-[#FFF5CC] p-3 shadow-inner">
                    <span className="text-xl text-[#2CA58D]" aria-hidden>
                      🤝
                    </span>
                    <div>
                      <p className="font-semibold">Trusted local crew</p>
                      <p className="text-[#0F5132]/75">Background checked, highly rated cleaners that feel like family.</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3 rounded-2xl bg-[#FFE8D6] p-3 shadow-inner">
                    <span className="text-xl text-[#2CA58D]" aria-hidden>
                      💬
                    </span>
                    <div>
                      <p className="font-semibold">Personalized checklists</p>
                      <p className="text-[#0F5132]/75">Every visit tailored around your home&apos;s priorities.</p>
                    </div>
                  </div>
                </div>
              </motion.div>
              <motion.div
                className="mt-6 rounded-3xl border border-[#0F5132]/10 bg-white/85 p-6 text-sm text-[#0F5132] shadow-[0_8px_24px_rgba(0,0,0,0.06)]"
                initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
                animate={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: shouldReduceMotion ? 0 : 0.15 }}
              >
                <div className="flex flex-wrap items-center gap-3 text-[#0F5132]">
                  <div className="flex items-center gap-1 text-lg font-semibold">
                    <span className="text-[#2CA58D]" aria-hidden>⭐</span>
                    4.9 average rating
                  </div>
                  <span className="rounded-full bg-[#FFE8D6] px-3 py-1 text-xs font-semibold uppercase tracking-[0.28em] text-[#0F5132]">
                    200+ neighbors
                  </span>
                </div>
                <p className="mt-3 text-[#0F5132]/75">
                  “Every visit ends with a sparkle check and a happy client follow-up. That&apos;s the Nellie difference.”
                </p>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
