import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/common/button';
import { ChevronLeftIcon } from '@/components/common/icons';
import { HOME_HERO_CTA, HOME_HERO_SUBTITLE, HOME_HERO_TITLE } from '@/constants/ui';
import { ROUTES } from '@/constants/config';
import heroImage from '@/public/images/landing/hero.png';

export default function HeroSection() {
  return (
    <section className="w-full px-4 sm:px-8 lg:px-11 py-6 lg:py-8">
      <div
        className="rounded-[20px] py-8 lg:py-10 pe-4 lg:pe-8 ps-0 max-w-[1350px] mx-auto"
        style={{
          backgroundImage:
            'linear-gradient(242.7deg, rgb(153, 202, 255) 0%, rgb(249, 251, 254) 49.8%, rgb(129, 213, 157) 99.2%)',
        }}
      >
        <div className="flex flex-col lg:flex-row items-center gap-8 lg:gap-14 bg-transparent">
          <div className="w-full lg:w-[31%] flex flex-col gap-8 lg:gap-11 items-end text-right px-4 lg:px-0">
            <div className="flex flex-col gap-6 items-end">
              <h1 className="text-[2.5rem] lg:text-[4.375rem] font-extrabold text-ocean-10 leading-[1.2] text-right">
                {HOME_HERO_TITLE}
              </h1>
              <p className="text-xl lg:text-[1.625rem] font-extrabold text-ocean-08">
                {HOME_HERO_SUBTITLE}
              </p>
            </div>
            <Link href={ROUTES.SERVICES.BASE}>
              <Button variant="default" size="v2" icon={<ChevronLeftIcon size={24} />}>
                {HOME_HERO_CTA}
              </Button>
            </Link>
          </div>
          <div className="w-full lg:w-[62%] shrink-0">
            <Image
              src={heroImage}
              alt=""
              className="w-full h-auto max-h-[562px] object-contain"
              priority
            />
          </div>
        </div>
      </div>
    </section>
  );
}
