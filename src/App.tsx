import { Suspense, lazy } from 'react';
import Navigation from './components/Navigation';
import Footer from './components/Footer';
import Hero from './sections/Hero';
import Services from './sections/Services';
import WhyChooseUs from './sections/WhyChooseUs';
import Pricing from './sections/Pricing';
import ServiceAreas from './sections/ServiceAreas';
import Contact from './sections/Contact';
import { ToastProvider } from './components/ToastContext';

const Testimonials = lazy(() => import('./sections/Testimonials'));
const About = lazy(() => import('./sections/About'));
const FAQ = lazy(() => import('./sections/FAQ'));

const SectionFallback = ({ label }: { label: string }) => (
  <section className="py-20">
    <div className="mx-auto max-w-5xl animate-pulse rounded-3xl border border-primaryLight/60 bg-white/70 px-4 py-16 text-center text-sm text-primaryDark/60">
      Loading {label}…
    </div>
  </section>
);

const App = () => (
  <ToastProvider>
    <div className="flex min-h-screen flex-col bg-accentBg text-primaryDark">
      <Navigation />
      <main id="main" className="flex-1 overflow-hidden">
        <Hero />
        <Services />
        <WhyChooseUs />
        <Pricing />
        <ServiceAreas />
        <Suspense fallback={<SectionFallback label="testimonials" />}>
          <Testimonials />
        </Suspense>
        <Suspense fallback={<SectionFallback label="about Nellie" />}>
          <About />
        </Suspense>
        <Suspense fallback={<SectionFallback label="frequently asked questions" />}>
          <FAQ />
        </Suspense>
        <Contact />
      </main>
      <Footer />
    </div>
  </ToastProvider>
);

export default App;
