import Image from 'next/image';
import { HOME_STEPS } from '@/constants/ui';
import SectionHeading from './SectionHeading';
import { StepCard } from './StepCard';
import stepImg1 from '@/public/images/landing/step-img-1.png';
import stepImg2 from '@/public/images/landing/step-img-2.png';
import dnaImg from '@/public/images/landing/dna-transparent.png';

function StepsIllustration() {
  return (
    <div className="relative w-[457px] h-[485px]">
      <div className="absolute end-0 top-2 w-[248px] h-[418px] -rotate-[10.64deg] rounded-[20px] overflow-hidden shadow-e5">
        <Image src={stepImg2} alt="" fill className="object-cover" sizes="248px" />
      </div>
      <div className="absolute start-0 top-0 w-[222px] h-[431px] rotate-[10.64deg] rounded-[20px] overflow-hidden shadow-e5 z-10">
        <Image src={stepImg1} alt="" fill className="object-cover" sizes="222px" />
      </div>
    </div>
  );
}

export default function StepsSection() {
  const steps = [
    HOME_STEPS[0],
    HOME_STEPS[1],
    HOME_STEPS[2],
    HOME_STEPS[3],
  ];

  return (
    <section className="relative w-full px-11 py-16 bg-sky-02/60">
      <Image src={dnaImg} alt={'dna image'} className="absolute top-0 left-0 w-full w-[185px] h-[282px]" />
      <SectionHeading className="mb-[100px]">
        <span>مراحل</span>
        <span className="text-sky-800">درخواست</span>
        <span>خدمات آزمایشگاهی</span>
      </SectionHeading>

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
