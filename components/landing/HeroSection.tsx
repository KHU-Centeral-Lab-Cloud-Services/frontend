import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/common/button';
import { ChevronLeftIcon } from '@/components/common/icons';
import { HOME_HERO_CTA, HOME_HERO_SUBTITLE, HOME_HERO_TITLE } from '@/constants/ui';
import { ROUTES } from '@/constants/config';
import heroImage from '@/public/images/landing/hero.png';
import arrowLeftIcon from '@/public/icons/landing/arrow-left-fill.svg';

export default function HeroSection() {
  return (
    <section className="w-full px-11 py-8">
      <div
        className="rounded-[20px] py-10 pe-8 ps-0 max-w-[1350px] mx-auto"
        style={{
          backgroundImage:
            'linear-gradient(242.7deg, rgb(153, 202, 255) 0%, rgb(249, 251, 254) 49.8%, rgb(129, 213, 157) 99.2%)',
        }}
      >
        <div className="flex flex-row items-center justify-end gap-14 bg-transparent">
          <div className="w-[31%] flex flex-col gap-11 items-end text-right">
            <div className="flex flex-col gap-6 items-end">
              <h1 className="text-[4.375rem] font-extrabold text-ocean-10 leading-[1.2] text-right">
                {HOME_HERO_TITLE}
              </h1>
              <p className="text-[1.625rem] font-extrabold text-ocean-08">
                {HOME_HERO_SUBTITLE}
              </p>
            </div>
            <Link href={ROUTES.SERVICES.BASE}>
              <Button
                variant="default"
                size="v2"
                className="font-normal"
                icon={<Image src={arrowLeftIcon} alt="" width={24} height={24} className="shrink-0" aria-hidden />}
                iconPosition="end"
              >
                {HOME_HERO_CTA}
              </Button>
            </Link>
          </div>
          <div className="w-[62%] shrink-0">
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
