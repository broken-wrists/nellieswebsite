import SectionHeading from '../components/SectionHeading';
import ScrollReveal from '../components/ScrollReveal';

const pillars = [
  {
    title: 'Trusted & dependable',
    copy: 'We arrive on time, do what we promise, and document every visit so you have complete confidence in the results.',
    badge: { label: 'Trusted', className: 'bg-[#E9F8EF] text-[#0F5132]' }
  },
  {
    title: 'Professionally vetted team',
    copy: 'Every Pro passes background checks, in-field training, and ongoing quality audits.',
    badge: { label: 'Team', className: 'bg-[#FFF5CC] text-[#0F5132]' }
  },
  {
    title: 'Eco-safe products',
    copy: 'We favor plant-powered, non-toxic solutions that are safe for kids, pets, and allergy-sensitive households.',
    badge: { label: 'Eco', className: 'bg-[#E9F8EF] text-[#0F5132]' }
  },
  {
    title: 'Satisfaction guarantee',
    copy: 'If anything is missed, we return within 24 hours to make it right—no questions asked.',
    badge: { label: 'Service', className: 'bg-[#FFE8D6] text-[#0F5132]' }
  }
];

const WhyChooseUs = () => (
  <section id="why-us" className="bg-[#E9F8EF]/60 border-t border-emerald-900/10 py-20 md:py-24">
    <div className="mx-auto max-w-6xl px-4 md:px-8">
      <SectionHeading
        eyebrow="Why Choose Us"
        title="Professional care. Personal touch."
        description="From flexible scheduling to eco-conscious supplies, we obsess over details that make your life easier."
      />
      <div className="mt-12 grid gap-8 md:grid-cols-2">
        {pillars.map((pillar, idx) => (
          <ScrollReveal key={pillar.title} delay={idx * 0.05}>
            <div className="relative overflow-hidden rounded-2xl border border-[#D1E7DD] bg-white p-8 text-[#0F5132] shadow-[0_8px_24px_rgba(16,89,70,0.06)]">
              <span
                className={`pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(255,232,214,0.12),transparent)]`}
                aria-hidden
              />
              <div className="relative">
                <span
                  className={`inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] ${pillar.badge.className}`}
                >
                  {pillar.badge.label}
                </span>
                <h3 className="mt-4 text-2xl font-semibold text-[#0F5132]">{pillar.title}</h3>
                <p className="mt-3 text-sm text-[#0F5132]/75">{pillar.copy}</p>
              </div>
            </div>
          </ScrollReveal>
        ))}
      </div>
    </div>
  </section>
);

export default WhyChooseUs;
