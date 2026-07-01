'use client';

import { useState } from 'react';
import { HOME_REVIEWS } from '@/constants/ui';
import SectionHeading from './SectionHeading';
import ReviewCard from './ReviewCard';

export default function ReviewsSection() {
  const [activeIndex, setActiveIndex] = useState(1);

  const getIndex = (offset: number) =>
    (activeIndex + offset + HOME_REVIEWS.length) % HOME_REVIEWS.length;

  return (
    <section className="w-full px-4 sm:px-8 lg:px-11 py-12 lg:py-20 overflow-hidden bg-sky-02/60">
      <SectionHeading
        className="mb-10 lg:mb-12"
        prefix="نظرات "
        accent="شما"
      />
      <div className="relative max-w-[1200px] mx-auto">
        <div className="hidden lg:flex items-center justify-center min-h-[320px]">
          <button
            type="button"
            onClick={() => setActiveIndex(getIndex(-1))}
            className="shrink-0 -me-20 z-0 cursor-pointer border-0 bg-transparent p-0"
            aria-label="نظر قبلی"
          >
            <ReviewCard
              {...HOME_REVIEWS[getIndex(-1)]}
              className="max-w-[380px] scale-[0.92] pointer-events-none"
            />
          </button>
          <ReviewCard
            {...HOME_REVIEWS[activeIndex]}
            featured
            className="max-w-[668px] shrink-0 z-10"
          />
          <button
            type="button"
            onClick={() => setActiveIndex(getIndex(1))}
            className="shrink-0 -ms-20 z-0 cursor-pointer border-0 bg-transparent p-0"
            aria-label="نظر بعدی"
          >
            <ReviewCard
              {...HOME_REVIEWS[getIndex(1)]}
              className="max-w-[380px] scale-[0.92] pointer-events-none"
            />
          </button>
        </div>

        <div className="lg:hidden">
          <ReviewCard {...HOME_REVIEWS[activeIndex]} featured />
        </div>
      </div>
    </section>
  );
}
