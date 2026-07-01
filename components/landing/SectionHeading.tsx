import { cn } from '@/src/lib/utils';

type SectionHeadingProps = {
  children?: React.ReactNode;
  className?: string;
  prefix?: string;
  accent?: string;
  suffix?: string;
};

export default function SectionHeading({
  children,
  className,
  prefix,
  accent,
  suffix,
}: SectionHeadingProps) {
  if (prefix && accent) {
    return (
      <h2 className={cn('text-headline3 font-bold text-center text-sky-10', className)}>
        <span>{prefix}</span>
        <span className="text-sky-08">{accent}</span>
        {suffix && <span>{suffix}</span>}
      </h2>
    );
  }

  return (
    <h2 className={cn('text-headline3 font-bold text-sky-10 text-center', className)}>
      {children}
    </h2>
  );
}
