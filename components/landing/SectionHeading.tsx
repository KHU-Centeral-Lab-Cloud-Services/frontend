import { cn } from '@/src/lib/utils';

type SectionHeadingProps = {
  children?: React.ReactNode;
  className?: string;
};

export default function SectionHeading({
  children,
  className,
}: SectionHeadingProps) {
  return (
    <h2
      className={cn(
        'text-headline3 text-center font-bold',
        'flex justify-center gap-[10px] p-[10px]',
        className
      )}
    >
      {children}
    </h2>
  );
}
