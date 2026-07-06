import Image from 'next/image';
import Link from 'next/link';
import { HOME_SERVICES_MORE_INFO } from '@/constants/ui';

type BlogCardProps = {
  title: string;
  excerpt: string;
  day: string;
  month: string;
  href: string;
  image: string;
};

export default function BlogCard({ title, excerpt, day, month, href, image }: BlogCardProps) {
  return (
    <article className="flex flex-row gap-6 bg-background rounded-[20px] shadow-e5 p-9 w-full max-w-[500px] min-h-[250px]">
      <div className="relative shrink-0 w-[110px] h-[125px] rounded-[20px] overflow-hidden">
        <Image src={image} alt="" fill className="object-cover" sizes="110px" />
        <div className="absolute top-0 start-0 bg-[#004FA3] text-sky-01 text-[16px] leading-[0.75] font-normal px-1.5 pt-2.5 pb-1.5 rounded-[20px] text-center w-[40px] h-[40px] z-10">
          {day} <span className="text-[8px]">{month}</span>
        </div>
      </div>
      <div className="flex flex-col gap-4 flex-1 items-end text-right">
        <div className="flex flex-col gap-2">
          <h3 className="text-title2 font-semibold text-foreground text-[22px]">{title}</h3>
          <p className="text-body2 text-foreground text-lg font-normal">{excerpt}</p>
        </div>
        <Link
          href={href}
          className="text-lg text-sky-06 hover:underline self-end px-7"
        >
          {HOME_SERVICES_MORE_INFO}
        </Link>
      </div>

    </article>
  );
}
