import { HOME_SERVICES, HOME_SERVICES_TITLE } from '@/constants/ui';
import SectionHeading from './SectionHeading';
import { ServiceCard } from './ServiceCard';

export default function ServicesSection() {
  const services = [...HOME_SERVICES].reverse();

  return (
    <section className="w-full px-4 sm:px-8 lg:px-11 py-12 lg:py-16">
      <SectionHeading className="mb-10 lg:mb-12">{HOME_SERVICES_TITLE}</SectionHeading>
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6 justify-items-center max-w-[1350px] mx-auto">
        {services.map((service) => (
          <ServiceCard key={service.title} {...service} />
        ))}
      </div>
    </section>
  );
}
