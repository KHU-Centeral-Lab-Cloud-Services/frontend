import { HOME_SERVICES } from '@/constants/ui';
import SectionHeading from './SectionHeading';
import { ServiceCard } from './ServiceCard';
import { cn } from '@/src/lib/utils';

export default function ServicesSection() {
  const services = [...HOME_SERVICES].reverse();

  return (
    <section className="w-full px-11 pt-8 pb-[150px]">
      <SectionHeading className="mb-[38px]">
        خدمات <span className="text-ocean-09">ما</span>
      </SectionHeading>
      <div className="grid grid-cols-4 gap-7 justify-items-center max-w-[1350px] mx-auto">
        {services.map((service) => (
          <ServiceCard key={service.title} {...service} />
        ))}
      </div>
    </section>
  );
}
