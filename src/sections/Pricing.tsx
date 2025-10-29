import SectionHeading from '../components/SectionHeading';
import ScrollReveal from '../components/ScrollReveal';

const tiers = [
  {
    name: 'Fresh Start',
    description: 'Ideal for apartments and cozy homes needing routine shine.',
    price: 'from $129',
    perks: ['Weekly or bi-weekly visits', 'Kitchen & bath detail', 'Dust + vacuum + mop'],
    badgeClass: 'bg-[#E9F8EF] text-[#0F5132]'
  },
  {
    name: 'Deep Refresh',
    description: 'Our most requested clean with extra focus on buildup and details.',
    price: 'from $219',
    perks: ['Inside appliances & cabinets', 'Baseboards + trim polishing', 'High-touch disinfecting'],
    badgeClass: 'bg-[#FFE8D6] text-[#0F5132]'
  },
  {
    name: 'Signature Move',
    description: 'Perfect for move in/out or pre-sale listings that must impress.',
    price: 'from $329',
    perks: ['Full property scrub down', 'Interior windows & sills', 'Detailed checklist sign-off'],
    badgeClass: 'bg-[#FFF5CC] text-[#0F5132]'
  }
];

const Pricing = () => (
  <section id="pricing" className="bg-white border-t border-emerald-900/10 py-20 md:py-24">
    <div className="mx-auto max-w-6xl px-4 md:px-8">
      <SectionHeading
        eyebrow="Transparent Pricing"
        title="Choose the clean that fits your lifestyle"
        description="Request a tailored estimate in minutes. Rates adjust based on square footage, layout, and add-ons."
      />
      <div className="mt-12 grid gap-6 lg:grid-cols-3">
        {tiers.map((tier, idx) => (
          <ScrollReveal key={tier.name} delay={idx * 0.07}>
            <div className="relative flex flex-col overflow-hidden rounded-2xl border border-[#D1E7DD] bg-white p-8 text-[#0F5132] shadow-[0_8px_24px_rgba(16,89,70,0.06)]">
              <span className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(255,232,214,0.12),transparent)]" aria-hidden />
              <div className={`relative w-max rounded-full px-4 py-1 text-xs font-semibold uppercase tracking-[0.25em] ${tier.badgeClass}`}>
                {tier.name}
              </div>
              <div className="relative mt-4 text-3xl font-bold text-[#0F5132]">{tier.price}</div>
              <p className="relative mt-3 flex-1 text-sm text-[#0F5132]/75">{tier.description}</p>
              <ul className="relative mt-6 space-y-3 text-sm text-[#0F5132]">
                {tier.perks.map((perk) => (
                  <li key={perk} className="flex items-start gap-3">
                    <span className="mt-0.5 text-[#198754]">✔</span>
                    <span>{perk}</span>
                  </li>
                ))}
              </ul>
            </div>
          </ScrollReveal>
        ))}
      </div>
    </div>
  </section>
);

export default Pricing;
