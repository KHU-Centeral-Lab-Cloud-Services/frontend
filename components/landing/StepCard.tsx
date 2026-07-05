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
        'flex flex-col items-center gap-2.5 bg-background rounded-[20px] p-4 min-h-[200px] w-full',
        className
      )}
    >
      <div className="w-20 h-20 rounded-full bg-[#d2e8ff] flex items-center justify-center text-sky-08">
        <Image src={iconImage} alt={title} width={48} height={48} />
      </div>
      <div className="flex flex-col items-center gap-1.5 text-center">
        <span className="text-body1 text-sky-08">{step}</span>
        <h3 className="text-title2 font-semibold text-sky-11">{title}</h3>
      </div>
    </div>
  );
}
