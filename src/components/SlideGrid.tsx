'use client';

import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { Slide } from '@/types/slide';

interface Props {
  slides: Slide[];
  currentSlide: number;
  onSelectSlide: (index: number) => void;
  onClose: () => void;
}

export function SlideGrid({ slides, currentSlide, onSelectSlide, onClose }: Props) {
  const containerRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(containerRef.current, {
        opacity: 0,
        duration: 0.2,
        ease: 'power2.out',
      });

      gsap.from('.grid-header', {
        y: -20,
        opacity: 0,
        duration: 0.3,
        ease: 'power2.out',
      });

      gsap.from('.grid-item', {
        scale: 0.9,
        opacity: 0,
        duration: 0.3,
        stagger: 0.02,
        ease: 'power2.out',
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 bg-background/98 backdrop-blur-md z-50 overflow-auto"
      onClick={onClose}
    >
      <div className="container mx-auto p-8">
        <div className="grid-header flex justify-between items-center mb-8">
          <h2 className="text-2xl font-bold text-white">All Slides</h2>
          <button
            onClick={onClose}
            className="text-muted hover:text-white transition-colors text-sm flex items-center gap-2"
          >
            Press <kbd className="px-2 py-1 bg-card rounded text-xs border border-white/10">G</kbd> or{' '}
            <kbd className="px-2 py-1 bg-card rounded text-xs border border-white/10">Esc</kbd> to close
          </button>
        </div>
        <div
          ref={gridRef}
          className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 xl:grid-cols-8 gap-4"
          onClick={(e) => e.stopPropagation()}
        >
          {slides.map((slide, index) => (
            <button
              key={slide.id}
              onClick={() => {
                onSelectSlide(index);
                onClose();
              }}
              className={`
                grid-item aspect-video bg-card rounded-lg p-4 text-left transition-all duration-200
                hover:bg-card-alt hover:scale-105
                ${currentSlide === index ? 'ring-2 ring-accent shadow-lg shadow-accent/20' : 'border border-white/5 hover:border-accent/30'}
              `}
            >
              <span className="text-accent text-sm font-mono font-bold">
                {String(index + 1).padStart(2, '0')}
              </span>
              <h3 className="text-white text-sm font-medium mt-2 line-clamp-2">
                {slide.title}
              </h3>
              <span className="text-muted text-xs mt-1 capitalize block">
                {slide.type.replace('-', ' ')}
              </span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
