import { HOME_SERVICES, HOME_SERVICES_TITLE } from '@/constants/ui';
import SectionHeading from './SectionHeading';
import { ServiceCard } from './ServiceCard';

export default function ServicesSection() {
  const services = [...HOME_SERVICES].reverse();

  return (
    <section className="w-full px-11 py-16">
      <SectionHeading className="mb-12">{HOME_SERVICES_TITLE}</SectionHeading>
      <div className="grid grid-cols-4 gap-6 justify-items-center max-w-[1350px] mx-auto">
        {services.map((service) => (
          <ServiceCard key={service.title} {...service} />
        ))}
      </div>
    </section>
  );
}
