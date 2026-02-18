'use client';

import { TimelineSlide as TimelineSlideType } from '@/types/slide';

interface Props {
  slide: TimelineSlideType;
}

export function TimelineSlide({ slide }: Props) {
  return (
    <div className="flex flex-col h-full px-8 md:px-16 py-16">
      <h1 className="text-4xl md:text-5xl font-bold text-white mb-16 text-center">
        {slide.title}
      </h1>
      <div className="flex-1 flex items-center justify-center">
        <div className="relative w-full max-w-5xl">
          {/* Connection line */}
          <div className="absolute top-6 left-0 right-0 h-1 bg-card hidden md:block">
            <div className="h-full bg-accent" />
          </div>

          {/* Steps */}
          <div className="grid grid-cols-2 md:flex md:justify-between gap-8 md:gap-4">
            {slide.steps.map((step, index) => (
              <div key={index} className="flex flex-col items-center relative">
                <div className="w-12 h-12 rounded-full bg-accent flex items-center justify-center z-10 shadow-lg shadow-accent/30 hover:scale-110 transition-transform">
                  <span className="text-background font-bold text-lg">
                    {index + 1}
                  </span>
                </div>
                <span className="text-white font-semibold mt-4 text-center">
                  {step.label}
                </span>
                {step.description && (
                  <span className="text-muted text-sm mt-1 text-center">
                    {step.description}
                  </span>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
