'use client';

import { Emoji } from 'react-apple-emojis';
import { QASlide as QASlideType } from '@/types/slide';

interface Props {
  slide: QASlideType;
}

export function QASlide({ slide }: Props) {
  const isThankYou = slide.id === 'thank-you';

  return (
    <div className="flex flex-col items-center justify-center h-full px-8 text-center">
      <h1 className="text-7xl md:text-9xl font-bold text-accent mb-8 flex items-center gap-4">
        {slide.mainText}
        {isThankYou ? <Emoji name="folded-hands" width={72} /> : <Emoji name="raising-hands" width={72} />}
      </h1>
      {slide.subText && (
        <p className="text-2xl md:text-3xl text-muted">{slide.subText}</p>
      )}
    </div>
  );
}
