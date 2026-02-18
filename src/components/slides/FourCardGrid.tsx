'use client';

import Image from 'next/image';
import { FourCardGridSlide } from '@/types/slide';

interface Props {
  slide: FourCardGridSlide;
}

export function FourCardGrid({ slide }: Props) {
  const isFlappySlide = slide.id === 'what-building';

  return (
    <div className="flex flex-col h-full px-8 md:px-16 py-16">
      <h1 className="text-4xl md:text-5xl font-bold text-white mb-12 text-center">
        {slide.title}
      </h1>

      <div className="flex-1 flex items-center justify-center gap-12">
        {isFlappySlide && (
          <div className="hidden lg:block">
            <Image
              src="/images/flappy_bird_poster.png"
              alt="Flappy Bird"
              width={280}
              height={400}
              className="rounded-xl shadow-2xl shadow-accent/20"
            />
          </div>
        )}

        <div className={`grid grid-cols-1 md:grid-cols-2 gap-6 ${isFlappySlide ? 'max-w-3xl' : 'max-w-5xl'} w-full`}>
          {slide.cards.map((card) => (
            <div
              key={card.number}
              className="bg-card border border-white/5 rounded-xl p-6 md:p-8 hover:bg-card-alt transition-all duration-300 hover:scale-[1.02] group"
            >
              <span className="text-4xl md:text-5xl font-bold text-accent">
                {card.number}
              </span>
              <h3 className="text-xl md:text-2xl font-semibold text-white mt-4 mb-3 group-hover:text-accent transition-colors">
                {card.title}
              </h3>
              <p className="text-muted text-sm md:text-base leading-relaxed">
                {card.body}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
