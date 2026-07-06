import StarRating from './StarRating';
import { cn } from '@/src/lib/utils';

type ReviewCardProps = {
  quote: string;
  author: string;
  rating: number;
  featured?: boolean;
  className?: string;
};

export default function ReviewCard({
  quote,
  author,
  rating,
  featured,
  className,
}: ReviewCardProps) {
  return (
    <article
      className={cn(
        'flex flex-col items-center justify-center gap-4 rounded-[20px] shadow-e7 px-8 py-5 min-h-[236px] w-full',
        featured
          ? 'bg-sky-08 text-white z-10'
          : 'bg-sky-02 text-sky-08 opacity-60',
        className
      )}
    >
      <StarRating rating={rating} variant={featured ? 'light' : 'default'} />
      <p className={cn('text-title2 font-bold text-center leading-relaxed max-w-[486px]', featured ? 'text-white' : 'text-sky-08')}>
        {quote}
      </p>
      <p className={cn('text-title3', featured ? 'text-white' : 'text-sky-08')}>{author}</p>
    </article>
  );
}
