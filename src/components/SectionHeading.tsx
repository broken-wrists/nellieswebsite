import { ReactNode } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  description?: ReactNode;
}

const SectionHeading = ({ eyebrow, title, description }: SectionHeadingProps) => {
  const shouldReduceMotion = useReducedMotion();

  return (
    <div className="mx-auto max-w-3xl text-center">
      <motion.p
        className="text-sm font-semibold uppercase tracking-[0.3em] text-primary"
        initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
        whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.4 }}
      >
        {eyebrow}
      </motion.p>
      <motion.h2
        className="mt-2 text-3xl font-bold text-primaryDark md:text-4xl"
        initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
        whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.45, delay: shouldReduceMotion ? 0 : 0.05 }}
      >
        {title}
      </motion.h2>
      {description ? (
        <motion.div
          className="mt-3 text-base text-primaryDark/80 md:text-lg"
          initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
          whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.45, delay: shouldReduceMotion ? 0 : 0.1 }}
        >
          {description}
        </motion.div>
      ) : null}
    </div>
  );
};

export default SectionHeading;
