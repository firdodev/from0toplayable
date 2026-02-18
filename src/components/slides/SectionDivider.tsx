'use client';

import { SectionDividerSlide } from '@/types/slide';

interface Props {
  slide: SectionDividerSlide;
}

export function SectionDivider({ slide }: Props) {
  return (
    <div className="flex flex-col items-center justify-center h-full px-8 text-center">
      <span className="text-[12rem] md:text-[16rem] font-bold text-accent leading-none">
        {slide.phaseNumber}
      </span>
      <h2 className="text-4xl md:text-6xl font-bold text-white mt-4 mb-4">
        {slide.phaseTitle}
      </h2>
      {slide.description && (
        <p className="text-xl md:text-2xl text-muted max-w-2xl">
          {slide.description}
        </p>
      )}
    </div>
  );
}
