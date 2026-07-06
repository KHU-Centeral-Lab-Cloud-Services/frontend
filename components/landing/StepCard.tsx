import Image from 'next/image';
import { cn } from '@/src/lib/utils';
import formIcon from '@/public/icons/landing/form.svg';
import sendIcon from '@/public/icons/landing/send.svg';
import doneRingIcon from '@/public/icons/landing/done-ring.svg';
import archiveIcon from '@/public/icons/landing/archive.svg';

const iconMap = {
  form: formIcon,
  send: sendIcon,
  done: doneRingIcon,
  archive: archiveIcon,
} as const;

type StepCardProps = {
  step: string;
  title: string;
  icon: keyof typeof iconMap;
  className?: string;
};

export function StepCard({ step, title, icon, className }: StepCardProps) {
  const iconImage = iconMap[icon];

  return (
    <div
      className={cn(
        ' bg-background rounded-[20px] py-2 px-14 min-h-[200px] w-full',
        className
      )}
    >
      <div className=' flex flex-col items-center gap-2.5 p-[10px]'>
        <div className="w-20 h-20 rounded-full bg-[#d2e8ff] flex items-center justify-center text-sky-08">
          <Image src={iconImage} alt={title} width={48} height={48} />
        </div>
        <div className="flex flex-col items-center gap-1.5 text-center">
          <div className="p-[10px]">
            <span className="text-[16px] font-[325] leading-[150%] text-sky-08">{step}</span>
          </div>
          <div className="p-[10px]">
            <h3 className="text-[24px] font-[450] leading-[150%] text-sky-11">{title}</h3>
          </div>
        </div>
      </div>
    </div>
  );  
}
