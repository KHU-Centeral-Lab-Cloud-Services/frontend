import Image, { StaticImageData } from 'next/image';
import Link from 'next/link';
import { cn } from '@/src/lib/utils';
import { HOME_SERVICES_CTA } from '@/constants/ui';

const themeStyles = {
  leaf: {
    card: 'bg-[#E8F5E9]',
    title: 'text-leaf-11',
    desc: 'text-leaf-09',
    cta: 'text-leaf-06',
  },
  sky: {
    card: 'bg-[#CCE4FF]',
    title: 'text-storm-10',
    desc: 'text-sky-08',
    cta: 'text-sky-08',
  },
  ocean: {
    card: 'bg-[#E3F2FD]',
    title: 'text-ocean-10',
    desc: 'text-ocean-08',
    cta: 'text-ocean-08',
  },
  fire: {
    card: 'bg-[#FFF3E0]',
    title: 'text-storm-10',
    desc: 'text-fire-05',
    cta: 'text-fire-05',
  },
} as const;

type ServiceCardProps = {
  title: string;
  description: string;
  image: StaticImageData;
  href: string;
  theme: keyof typeof themeStyles;
};

export function ServiceCard({ title, description, image, href, theme }: ServiceCardProps) {
  const styles = themeStyles[theme];

  return (
    <article
      className={cn(
        'relative flex-col overflow-hidden rounded-[20px] min-h-[200px] w-full max-w-[300px] mx-auto py-[13px]',
        styles.card
      )}
    >
      <div className="flex flex-col gap-1.5 items-start flex-1 z-10">
        <div className="p-[10px]">
          <h3 className={cn('text-right text-[24px] font-[450] leading-[150%]', styles.title)}>
            {title}
          </h3>
        </div>
        <div className="p-[10px]">
          <p className={cn('text-right text-[16px] font-[325] leading-[150%]', styles.desc)}>
            {description}
          </p>
        </div>
        <div className="mt-[22px] px-4">
          <Link
            href={href}
            className={cn('text-sm font-normal hover:underline', styles.cta)}
          >
            {HOME_SERVICES_CTA}
          </Link>
        </div>
      </div>
      <div className="absolute z-10 bottom-0 end-0 w-[126px] h-[71px] pointer-events-none">
        <Image src={image} alt="service image" className="object-contain object-bottom object-left" />
      </div>
    </article>
  );
  
}
