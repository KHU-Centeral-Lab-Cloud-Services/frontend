import Image from 'next/image';
import Link from 'next/link';
import { HOME_SERVICES_MORE_INFO } from '@/constants/ui';

type BlogCardProps = {
  title: string;
  excerpt: string;
  date: string;
  href: string;
  image: string;
};

export default function BlogCard({ title, excerpt, date, href, image }: BlogCardProps) {
  return (
    <article className="flex flex-row gap-6 bg-background rounded-[20px] shadow-e5 p-6 sm:p-9 w-full max-w-[500px] min-h-[250px]">
      <div className="flex flex-col gap-4 flex-1 items-end text-right">
        <div className="flex flex-col gap-2">
          <h3 className="text-title2 font-bold text-foreground">{title}</h3>
          <p className="text-body2 text-foreground">{excerpt}</p>
        </div>
        <Link
          href={href}
          className="text-sm text-leaf-06 hover:underline self-start"
        >
          {HOME_SERVICES_MORE_INFO}
        </Link>
      </div>
      <div className="relative shrink-0 w-[110px] h-[125px] rounded-[12px] overflow-hidden">
        <Image src={image} alt="" fill className="object-cover" sizes="110px" />
        <div className="absolute top-0 start-0 bg-primary text-sky-01 text-[10px] leading-tight font-medium px-1.5 py-1 rounded-ee-[12px] text-center min-w-[38px] z-10">
          {date}
        </div>
      </div>
    </article>
  );
}
