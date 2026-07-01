import Image from 'next/image';
import { HOME_STEPS } from '@/constants/ui';
import SectionHeading from './SectionHeading';
import { StepCard } from './StepCard';
import stepImg1 from '@/public/images/landing/step-img-1.png';
import stepImg2 from '@/public/images/landing/step-img-2.png';

function StepsIllustration() {
  return (
    <div className="relative w-full max-w-[457px] h-[465px] mx-auto">
      <div className="absolute start-0 top-2 w-[248px] h-[418px] -rotate-[10.64deg] rounded-[20px] overflow-hidden shadow-e5">
        <Image src={stepImg2} alt="" fill className="object-cover" sizes="248px" />
      </div>
      <div className="absolute end-0 top-0 w-[222px] h-[431px] rotate-[10.64deg] rounded-[20px] overflow-hidden shadow-e5 z-10">
        <Image src={stepImg1} alt="" fill className="object-cover" sizes="222px" />
      </div>
    </div>
  );
}

export default function StepsSection() {
  const steps = [
    HOME_STEPS[1],
    HOME_STEPS[0],
    HOME_STEPS[3],
    HOME_STEPS[2],
  ];

  return (
    <section className="w-full px-4 sm:px-8 lg:px-11 py-12 lg:py-20 bg-sky-02/60">
      <SectionHeading
        className="mb-10 lg:mb-20"
        prefix="مراحل "
        accent="درخواست"
        suffix=" خدمات آزمایشگاهی"
      />
      <div className="flex flex-col lg:flex-row items-center gap-10 lg:gap-16 max-w-[1356px] mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 lg:gap-[52px] flex-1 w-full order-2 lg:order-1">
          {steps.map((step) => (
            <StepCard key={step.title} {...step} />
          ))}
        </div>
        <div className="w-full lg:w-[34%] shrink-0 flex justify-center order-1 lg:order-2">
          <StepsIllustration />
        </div>
      </div>
    </section>
  );
}
