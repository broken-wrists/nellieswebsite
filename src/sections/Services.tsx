import ScrollReveal from '../components/ScrollReveal';
import SectionHeading from '../components/SectionHeading';

const services = [
  {
    title: 'Standard Clean',
    description: 'Routine maintenance clean that keeps surfaces sanitized, floors shining, and your home feeling fresh.',
    icon: '🧽',
    accentClass: 'bg-[#E9F8EF]'
  },
  {
    title: 'Deep Clean',
    description: 'Top-to-bottom detail focused scrub for kitchens, baths, baseboards, and hard-to-reach nooks.',
    icon: '✨',
    accentClass: 'bg-[#FFF5CC]'
  },
  {
    title: 'Move-In / Move-Out',
    description: 'Landlord-approved cleanings with appliance detailing, inside cabinets, and high-touch extras.',
    icon: '🚚',
    accentClass: 'bg-[#FFE8D6]'
  },
  {
    title: 'Eco-Friendly',
    description: 'Chemical-conscious clean using plant-based products safe for allergy-sensitive households.',
    icon: '🌿',
    accentClass: 'bg-[#E9F8EF]'
  }
];

const Services = () => (
  <section id="services" className="bg-white border-t border-emerald-900/10 py-20 md:py-24">
    <div className="mx-auto max-w-6xl px-4 md:px-8">
      <SectionHeading
        eyebrow="Our Services"
        title="Cleaning plans that match your routine"
        description="Pick the visit frequency, timeframe, and products that fit your lifestyle. We tailor each clean to meet your goals."
      />
      <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {services.map((service, index) => (
          <ScrollReveal
            key={service.title}
            delay={index * 0.05}
            className="rounded-2xl border border-[#D1E7DD] bg-white p-6 text-[#0F5132] shadow-[0_8px_24px_rgba(16,89,70,0.06)] transition hover:-translate-y-2 hover:shadow-[0_16px_40px_rgba(16,89,70,0.08)]"
          >
            <span className="pointer-events-none absolute inset-0" aria-hidden />
            <div
              className={`inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-[#0F5132] ${service.accentClass}`}
            >
              <span className="text-lg" aria-hidden>
                {service.icon}
              </span>
              <span>{service.title}</span>
            </div>
            <p className="mt-4 text-sm text-[#0F5132]/75">{service.description}</p>
          </ScrollReveal>
        ))}
      </div>
    </div>
  </section>
);

export default Services;
