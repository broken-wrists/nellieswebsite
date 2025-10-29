import SectionHeading from '../components/SectionHeading';
import ScrollReveal from '../components/ScrollReveal';

const areas = ['Downtown Metro', 'Riverfront District', 'Westlake', 'Greenway Estates', 'Old Town', 'Harbor Heights', 'Willow Creek', 'North Hills'];

const accentClasses = ['bg-[#E9F8EF]', 'bg-[#FFE8D6]', 'bg-[#FFF5CC]', 'bg-[#E9F8EF]', 'bg-[#FFE8D6]', 'bg-[#FFF5CC]'];

const ServiceAreas = () => (
  <section id="areas" className="bg-[#E9F8EF]/60 border-t border-emerald-900/10 py-20 md:py-24">
    <div className="mx-auto max-w-6xl px-4 md:px-8">
      <SectionHeading
        eyebrow="Service Areas"
        title="Currently serving the metro and nearby suburbs"
        description="Don’t see your neighborhood? Reach out and we’ll confirm availability or place you on priority waitlist."
      />
      <ScrollReveal className="mt-10 rounded-2xl border border-[#D1E7DD] bg-white p-8 text-[#0F5132] shadow-[0_8px_24px_rgba(16,89,70,0.06)]">
        <ul className="grid gap-4 sm:grid-cols-2 md:grid-cols-4">
          {areas.map((area, index) => (
            <li
              key={area}
              className={`rounded-full border border-[#198754]/20 px-4 py-2 text-center text-sm font-semibold text-[#0F5132] ${accentClasses[index % accentClasses.length]}`}
            >
              {area}
            </li>
          ))}
        </ul>
      </ScrollReveal>
    </div>
  </section>
);

export default ServiceAreas;
