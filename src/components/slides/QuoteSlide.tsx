'use client';

import { Emoji } from 'react-apple-emojis';
import { QuoteSlide as QuoteSlideType } from '@/types/slide';

interface Props {
  slide: QuoteSlideType;
}

export function QuoteSlide({ slide }: Props) {
  return (
    <div className="flex flex-col items-center justify-center h-full px-8 md:px-16 text-center">
      <div className="max-w-4xl">
        <span className="text-8xl md:text-9xl text-accent font-serif leading-none block mb-4">
          &ldquo;
        </span>
        <blockquote className="text-3xl md:text-4xl lg:text-5xl text-white font-light italic leading-relaxed -mt-16">
          {slide.quote}
        </blockquote>
        <p className="text-xl md:text-2xl text-muted mt-8 flex items-center justify-center gap-2">
          &mdash; {slide.attribution} <Emoji name="rocket" width={24} />
        </p>
      </div>
    </div>
  );
}
