'use client';

import Image from 'next/image';
import { StepsListSlide } from '@/types/slide';

interface Props {
  slide: StepsListSlide;
}

export function StepsList({ slide }: Props) {
  const showUnityImage = slide.id === 'why-unity' || slide.id === 'setting-up';

  return (
    <div className="flex flex-col h-full px-8 md:px-16 py-16">
      <h1 className="text-4xl md:text-5xl font-bold text-white mb-12 text-center">
        {slide.title}
      </h1>
      <div className="flex-1 flex items-center justify-center">
        <div className="w-full max-w-5xl flex gap-12 items-center">
          <div className={`space-y-6 ${showUnityImage ? 'flex-1' : 'w-full max-w-3xl mx-auto'}`}>
            {slide.steps.map((step, index) => (
              <div key={index} className="flex gap-6 items-start group">
                <div className="flex-shrink-0 w-12 h-12 rounded-full bg-accent flex items-center justify-center group-hover:scale-110 transition-transform">
                  <span className="text-background font-bold text-xl">{index + 1}</span>
                </div>
                <div className="flex-1 pt-1">
                  <h3 className="text-xl md:text-2xl font-semibold text-white mb-1 group-hover:text-accent transition-colors">
                    {step.title}
                  </h3>
                  <p className="text-muted text-base md:text-lg">{step.description}</p>
                </div>
              </div>
            ))}
          </div>

          {showUnityImage && (
            <div className="hidden lg:flex flex-col items-center justify-center">
              <div className="bg-card rounded-2xl p-8 border border-white/10">
                <Image src="/images/unity_logo.png" alt="Unity" width={200} height={200} className="object-contain" />
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
