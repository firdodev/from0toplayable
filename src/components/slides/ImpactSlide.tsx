'use client';

import { ImpactSlide as ImpactSlideType } from '@/types/slide';

interface Props {
  slide: ImpactSlideType;
}

export function ImpactSlide({ slide }: Props) {
  return (
    <div className="flex flex-col items-center justify-center h-full px-8 text-center">
      <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold text-white max-w-5xl leading-tight">
        {slide.statement}
      </h1>
      {slide.subtext && (
        <p className="text-xl md:text-2xl text-muted mt-8 max-w-3xl">
          {slide.subtext}
        </p>
      )}
    </div>
  );
}
