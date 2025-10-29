import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

const links = [
  { href: '#services', label: 'Services' },
  { href: '#why-us', label: 'Why Us' },
  { href: '#pricing', label: 'Pricing' },
  { href: '#areas', label: 'Service Areas' },
  { href: '#testimonials', label: 'Testimonials' },
  { href: '#about', label: 'About' },
  { href: '#faq', label: 'FAQ' },
  { href: '#contact', label: 'Contact' }
];

const Navigation = () => {
  const [open, setOpen] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  return (
    <header className="sticky top-0 z-50">
      <div className="relative border-b border-white/10 bg-gradient-to-r from-emerald-600 via-teal-500 to-emerald-600 text-white backdrop-blur-sm">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:rounded-md focus:bg-green-600 focus:px-3 focus:py-2 focus:text-white"
        >
          Skip to content
        </a>
        <nav
          className="relative mx-auto flex max-w-6xl items-center justify-between px-4 py-4 md:px-8"
          aria-label="Main navigation"
        >
          <div className="flex items-center gap-3 whitespace-nowrap">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-emerald-700 shadow-sm ring-2 ring-white/30">
              <span className="text-xl font-bold drop-shadow-sm">N</span>
            </div>
            <div className="flex flex-col leading-tight">
              <p className="text-lg font-semibold text-white">Nellie&apos;s Cleaning Co.</p>
              <p className="text-sm text-white/80">Sparkling spaces, happy faces</p>
            </div>
          </div>
          <button
            type="button"
            className="ml-auto inline-flex items-center justify-center rounded-md border border-white/30 bg-white/20 px-3 py-2 text-sm font-semibold text-white transition hover:bg-white/30 focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-emerald-700/40 md:hidden"
            onClick={() => setOpen((prev) => !prev)}
            aria-expanded={open}
            aria-controls="nav-links"
          >
            <span className="sr-only">Toggle navigation</span>
            <svg
              className="h-5 w-5"
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
            >
              <path d="M4 6h16M4 12h16M4 18h16" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
          <ul
            id="nav-links"
            className={`${
              open ? 'grid' : 'hidden'
            } absolute right-4 top-full z-20 w-60 grid-cols-1 gap-2 rounded-2xl border border-white/15 bg-gradient-to-r from-emerald-600 via-teal-500 to-emerald-600 px-4 py-4 text-sm shadow-xl md:static md:w-auto md:flex md:flex-row md:items-center md:gap-6 md:rounded-none md:border-none md:bg-transparent md:bg-none md:p-0 md:shadow-none`}
          >
            {links.map((link, idx) => (
              <motion.li
                key={link.href}
                initial={
                  shouldReduceMotion
                    ? false
                    : {
                        opacity: 0,
                        y: -8
                      }
                }
                animate={
                  shouldReduceMotion
                    ? false
                    : {
                        opacity: 1,
                        y: 0
                      }
                }
                transition={{ duration: 0.25, delay: shouldReduceMotion ? 0 : idx * 0.03 }}
              >
                <a
                  href={link.href}
                  className="block rounded-full px-4 py-2 font-semibold !text-white transition-colors hover:text-emerald-50 hover:underline underline-offset-4 focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-emerald-700/40"
                  onClick={() => setOpen(false)}
                >
                  {link.label}
                </a>
              </motion.li>
            ))}
            <motion.li
              initial={shouldReduceMotion ? false : { opacity: 0, y: -8 }}
              animate={shouldReduceMotion ? false : { opacity: 1, y: 0 }}
              transition={{ duration: 0.25, delay: shouldReduceMotion ? 0 : links.length * 0.03 }}
              className="hidden md:block"
            >
              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-full border border-white/40 bg-white/90 px-5 py-2 text-sm font-semibold text-emerald-700 shadow-sm transition hover:bg-white focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-emerald-700/40"
              >
                Get a Quote
                <span aria-hidden>→</span>
              </a>
            </motion.li>
          </ul>
        </nav>
      </div>
    </header>
  );
};

export default Navigation;
