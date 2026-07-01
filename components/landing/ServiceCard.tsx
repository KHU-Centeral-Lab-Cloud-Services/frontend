import Image from 'next/image';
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
  image: string;
  href: string;
  theme: keyof typeof themeStyles;
};

export function ServiceCard({ title, description, image, href, theme }: ServiceCardProps) {
  const styles = themeStyles[theme];

  return (
    <article
      className={cn(
        'relative flex flex-col overflow-hidden rounded-[20px] min-h-[220px] w-full max-w-[300px] mx-auto',
        styles.card
      )}
    >
      <div className="flex flex-col gap-1.5 items-end p-4 pt-3 flex-1 z-10">
        <h3 className={cn('text-title2 font-semibold text-right', styles.title)}>{title}</h3>
        <p className={cn('text-body1 text-right', styles.desc)}>{description}</p>
        <Link
          href={href}
          className={cn('text-sm font-normal mt-3 hover:underline', styles.cta)}
        >
          {HOME_SERVICES_CTA}
        </Link>
      </div>
      <div className="absolute bottom-0 start-0 w-[55%] h-[55%] pointer-events-none">
        <Image
          src={image}
          alt=""
          fill
          className="object-contain object-bottom object-left"
          sizes="165px"
        />
      </div>
    </article>
  );
}
