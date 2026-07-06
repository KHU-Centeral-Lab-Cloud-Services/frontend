'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  type CarouselApi,
} from '@/components/common/carousel';
import { HOME_REVIEWS } from '@/constants/ui';
import { cn } from '@/src/lib/utils';
import SectionHeading from './SectionHeading';
import ReviewCard from './ReviewCard';

const HOLD_DURATION_MS = 5000;
const HOVER_DURATION_MS = 600;

export default function ReviewsSection() {
  const [api, setApi] = useState<CarouselApi>();
  const [selectedIndex, setSelectedIndex] = useState<number>(0);
  const [isPopped, setIsPopped] = useState<boolean>(false);
  const timeoutRefs = useRef<NodeJS.Timeout[]>([]);

  const clearAllTimeouts = () => {
    timeoutRefs.current.forEach(clearTimeout);
    timeoutRefs.current = [];
  };

  const playSequence = useCallback(() => {
    if (!api) return;

    clearAllTimeouts();
    setIsPopped(false);

    const currentIndex = api.selectedScrollSnap();
    setSelectedIndex(currentIndex);

    // 1. Wait 400ms for Embla to finish centering the slide
    const t1 = setTimeout(() => {
      setIsPopped(true);

      // 2. Wait 5 seconds while it's hovering up
      const t2 = setTimeout(() => {
        setIsPopped(false); // Descend

        // 3. Wait 400ms for it to land before moving to the next slide
        const t3 = setTimeout(() => {
          api.scrollNext();
        }, HOVER_DURATION_MS);

        timeoutRefs.current.push(t3);
      }, HOLD_DURATION_MS);

      timeoutRefs.current.push(t2);
    }, HOVER_DURATION_MS);

    timeoutRefs.current.push(t1);
  }, [api]);

  const handleCardClick = (index: number) => {
    if (!api) return;
    if (index === api.selectedScrollSnap()) return;
    api.scrollTo(index);
  };

  useEffect(() => {
    if (!api) return;

    api.on('select', playSequence);
    playSequence();

    return () => {
      clearAllTimeouts();
      api.off('select', playSequence);
    };
  }, [api, playSequence]);

  return (
    <section className="w-full py-20 overflow-x-clip bg-transparent">
      {/* Retain standard padding alignment just for the heading */}
      <div className="max-w-[1200px] mx-auto px-11">
        <SectionHeading
          className="mb-12"
        >
          نظرات <span className="text-sky-08">شما</span>
        </SectionHeading>
      </div>

      {/* 
        THE STRETCH LOGIC:
        We force this wrapper to stretch to full viewport width (100vw),
        effectively overriding any grid/flex parent layout widths.
      */}
      <div className="relative w-screen left-1/2 right-1/2 -ml-[50vw] -mr-[50vw]">
        <Carousel
          setApi={setApi}
          opts={{
            align: 'center',
            loop: true,
            containScroll: false,
            direction: 'rtl',
            startIndex: 0,
          }}
          className="w-full"
        >
          {/* 
            Leaving CarouselContent untouched allows it to keep its standard 
            overflow-hidden setup from carousel.tsx.
          */}
          <CarouselContent className="ml-0 items-end min-h-[320px] pt-12 pb-4">
            {HOME_REVIEWS.map((review, index) => {
              const isCurrentActive = index === selectedIndex;
              const shouldElevate = isCurrentActive && isPopped;

              return (
                <CarouselItem
                  key={index}
                  className="flex-[0_0_45%] min-w-0 pl-0 mr-6"
                >
                  <div
                    onClick={() => handleCardClick(index)}
                    className={cn(
                      "w-full rounded-2xl flex items-center justify-center shadow-md",
                      "transition-transform duration-400 ease-out",
                      !isCurrentActive && "cursor-pointer opacity-40 scale-95 hover:opacity-70",
                      shouldElevate ? "-translate-y-16 shadow-2xl scale-100" : "translate-y-0"
                    )}
                  >
                    <ReviewCard
                      {...review}
                      featured={shouldElevate}
                      className={cn(!shouldElevate && 'select-none')}
                    />
                  </div>
                </CarouselItem>
              );
            })}
          </CarouselContent>
        </Carousel>
      </div>
    </section>
  );
}