import { cn } from '@/src/lib/utils';
import StarFilledIcon from '@/public/icons/landing/star-fill.svg';
import StarIcon from '@/public/icons/landing/star.svg';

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
      {Array.from({ length: max }, (_, i) => {
        const Icon = i >= 5 - rating ? StarFilledIcon : StarIcon;
        return <Icon key={i} className="h-6 w-6" aria-hidden />;
      })}
    </div>
  );
}
