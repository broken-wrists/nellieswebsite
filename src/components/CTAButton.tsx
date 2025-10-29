import { ReactNode } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

interface CTAButtonProps {
  children: ReactNode;
  href: string;
  variant?: 'primary' | 'secondary';
  onClick?: () => void;
}

const CTAButton = ({ children, href, variant = 'primary', onClick }: CTAButtonProps) => {
  const shouldReduceMotion = useReducedMotion();
  const baseClass =
    'inline-flex items-center justify-center rounded-full px-6 py-3 text-sm font-semibold transition focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2';
  const variantClass =
    variant === 'primary'
      ? 'bg-[#198754] text-white shadow-card hover:-translate-y-0.5 hover:bg-[#166f45] focus-visible:ring-[#198754] focus-visible:ring-offset-[#E9F8EF]'
      : 'border border-[#198754]/30 bg-white text-[#0F5132] hover:border-[#198754]/60 focus-visible:ring-[#198754]';

  return (
    <motion.a
      href={href}
      className={`${baseClass} ${variantClass} ${shouldReduceMotion ? '' : 'will-change-transform'}`}
      whileHover={shouldReduceMotion ? undefined : { scale: 1.02 }}
      whileTap={shouldReduceMotion ? undefined : { scale: 0.98 }}
      onClick={onClick}
    >
      {children}
    </motion.a>
  );
};

export default CTAButton;
