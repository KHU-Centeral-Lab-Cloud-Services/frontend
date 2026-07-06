import Image from 'next/image';
import { cn } from '@/src/lib/utils';
import starFilledIcon from '@/public/icons/landing/star-fill.svg';
import starIcon from '@/public/icons/landing/star.svg';

type StarRatingProps = {
  rating: number;
  max?: number;
  className?: string;
  variant?: 'default' | 'light';
};

export default function StarRating({
  rating,
  max = 5,
  className,
  variant = 'default',
}: StarRatingProps) {
  return (
    <div className={cn('flex gap-1.5 justify-center', className)}>
      {Array.from({ length: max }, (_, i) => (
        <Image key={i} src={i >= (5 - rating) ? starFilledIcon : starIcon} alt={`star ${i + 1}`} width={24} height={24} />
      ))}
    </div>
  );
}
