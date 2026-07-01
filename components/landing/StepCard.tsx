import {
  ArchiveAddIcon,
  DoneRingIcon,
  FormIcon,
  SendIcon,
} from '@/components/common/icons';
import { cn } from '@/src/lib/utils';

const iconMap = {
  form: FormIcon,
  send: SendIcon,
  done: DoneRingIcon,
  archive: ArchiveAddIcon,
} as const;

type StepCardProps = {
  step: string;
  title: string;
  icon: keyof typeof iconMap;
  className?: string;
};

export function StepCard({ step, title, icon, className }: StepCardProps) {
  const Icon = iconMap[icon];

  return (
    <div
      className={cn(
        'flex flex-col items-center gap-2.5 bg-background rounded-[20px] p-4 min-h-[200px] w-full',
        className
      )}
    >
      <div className="w-20 h-20 rounded-full bg-[#d2e8ff] flex items-center justify-center text-sky-08">
        <Icon size={48} />
      </div>
      <div className="flex flex-col items-center gap-1.5 text-center">
        <span className="text-body1 text-sky-08">{step}</span>
        <h3 className="text-title2 font-semibold text-sky-11">{title}</h3>
      </div>
    </div>
  );
}
