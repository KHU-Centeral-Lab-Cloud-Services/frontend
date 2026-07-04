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
    <section className="w-full px-11 py-20 bg-sky-02/60">
      <SectionHeading
        className="mb-20"
        prefix="مراحل "
        accent="درخواست"
        suffix=" خدمات آزمایشگاهی"
      />
      <div className="flex flex-row items-center gap-16 max-w-[1356px] mx-auto">
        <div className="grid grid-cols-2 gap-[52px] flex-1 w-full">
          {steps.map((step) => (
            <StepCard key={step.title} {...step} />
          ))}
        </div>
        <div className="w-[34%] shrink-0 flex justify-center">
          <StepsIllustration />
        </div>
      </div>
    </section>
  );
}
