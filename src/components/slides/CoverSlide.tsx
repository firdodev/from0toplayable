'use client';

import Image from 'next/image';
import { Emoji } from 'react-apple-emojis';
import { CoverSlide as CoverSlideType } from '@/types/slide';

interface Props {
  slide: CoverSlideType;
}

export function CoverSlide({ slide }: Props) {
  return (
    <div className="flex flex-col items-center justify-center h-full px-8 text-center relative">
      <h1 className="text-6xl md:text-8xl font-bold text-white mb-6 tracking-tight flex items-center gap-4">
        {slide.title}
        <Emoji name="video-game" width={64} />
      </h1>
      <div className="w-32 h-1 bg-accent mb-8" />
      <p className="text-2xl md:text-3xl text-accent font-medium mb-12">
        {slide.subtitle}
      </p>

      <div className="mb-8">
        <Image
          src="/images/unyocorp_logo.webp"
          alt="UnyoCorp"
          width={120}
          height={40}
          className="opacity-80"
        />
      </div>

      <div className="absolute bottom-12 flex flex-col items-center gap-2 text-muted">
        <span className="text-lg font-medium">{slide.presenter}</span>
        <span className="text-sm">{slide.date}</span>
      </div>
    </div>
  );
}
