'use client';

import Image from 'next/image';
import { Emoji } from 'react-apple-emojis';
import { TwoColumnSlide } from '@/types/slide';

interface Props {
  slide: TwoColumnSlide;
}

export function TwoColumn({ slide }: Props) {
  const isAboutSlide = slide.id === 'who-am-i';

  return (
    <div className="flex flex-col h-full px-8 md:px-16 py-16">
      <h1 className="text-4xl md:text-5xl font-bold text-white mb-12 flex items-center gap-3">
        {slide.title}
        {isAboutSlide && <Emoji name="waving-hand" width={40} />}
      </h1>
      <div className="flex-1 grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-16">
        <div className="flex flex-col justify-center">
          {isAboutSlide && (
            <div className="mb-6">
              <Image
                src="/images/firdeus_kasaj_profile_pic.webp"
                alt="Firdeus Kasaj"
                width={120}
                height={120}
                className="rounded-full border-4 border-accent"
              />
            </div>
          )}
          <h2 className="text-2xl md:text-3xl font-semibold text-accent mb-4">
            {slide.leftTitle}
          </h2>
          <p className="text-lg md:text-xl text-white/80 leading-relaxed">
            {slide.leftDescription}
          </p>
        </div>
        <div className="flex flex-col gap-4 justify-center">
          {slide.rightItems.map((item, index) => (
            <div
              key={index}
              className="bg-card border-l-4 border-accent p-4 md:p-6 rounded-r-lg hover:bg-card-alt hover:translate-x-2 transition-all duration-300"
            >
              <h3 className="text-lg md:text-xl font-semibold text-white mb-2">
                {item.title}
              </h3>
              <p className="text-muted text-sm md:text-base">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
