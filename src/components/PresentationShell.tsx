'use client';

import { useState, useEffect, useCallback, useRef } from 'react';
import { gsap } from 'gsap';
import { Slide } from '@/types/slide';
import { Progress } from '@/components/ui/progress';
import { SlideGrid } from './SlideGrid';
import {
  CoverSlide,
  ImpactSlide,
  SectionDivider,
  TwoColumn,
  FourCardGrid,
  TimelineSlide,
  CodeSlide,
  QuoteSlide,
  StepsList,
  DiagramSlide,
  QASlide,
} from './slides';

interface Props {
  slides: Slide[];
}

export function PresentationShell({ slides }: Props) {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [showGrid, setShowGrid] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [slideKey, setSlideKey] = useState(0);
  const slideRef = useRef<HTMLDivElement>(null);
  const touchStartX = useRef<number | null>(null);

  const goToSlide = useCallback((index: number) => {
    if (index >= 0 && index < slides.length && index !== currentSlide) {
      // Animate out
      if (slideRef.current) {
        gsap.to(slideRef.current, {
          opacity: 0,
          x: index > currentSlide ? -30 : 30,
          duration: 0.2,
          ease: 'power2.in',
          onComplete: () => {
            setCurrentSlide(index);
            setSlideKey(prev => prev + 1);
            // Animate in
            if (slideRef.current) {
              gsap.fromTo(slideRef.current,
                { opacity: 0, x: index > currentSlide ? 30 : -30 },
                { opacity: 1, x: 0, duration: 0.3, ease: 'power2.out' }
              );
            }
          }
        });
      } else {
        setCurrentSlide(index);
        setSlideKey(prev => prev + 1);
      }
    }
  }, [slides.length, currentSlide]);

  const nextSlide = useCallback(() => {
    goToSlide(currentSlide + 1);
  }, [currentSlide, goToSlide]);

  const prevSlide = useCallback(() => {
    goToSlide(currentSlide - 1);
  }, [currentSlide, goToSlide]);

  const toggleFullscreen = useCallback(() => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().catch(() => {});
      setIsFullscreen(true);
    } else {
      document.exitFullscreen().catch(() => {});
      setIsFullscreen(false);
    }
  }, []);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) {
        return;
      }

      switch (e.key) {
        case 'ArrowRight':
        case 'ArrowDown':
        case ' ':
          e.preventDefault();
          if (!showGrid) nextSlide();
          break;
        case 'ArrowLeft':
        case 'ArrowUp':
          e.preventDefault();
          if (!showGrid) prevSlide();
          break;
        case 'g':
        case 'G':
          e.preventDefault();
          setShowGrid(!showGrid);
          break;
        case 'f':
        case 'F':
          e.preventDefault();
          toggleFullscreen();
          break;
        case 'Escape':
          e.preventDefault();
          if (showGrid) {
            setShowGrid(false);
          } else if (document.fullscreenElement) {
            document.exitFullscreen().catch(() => {});
          }
          break;
        case 'Home':
          e.preventDefault();
          goToSlide(0);
          break;
        case 'End':
          e.preventDefault();
          goToSlide(slides.length - 1);
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [nextSlide, prevSlide, showGrid, toggleFullscreen, goToSlide, slides.length]);

  // Fullscreen change listener
  useEffect(() => {
    const handleFullscreenChange = () => {
      setIsFullscreen(!!document.fullscreenElement);
    };

    document.addEventListener('fullscreenchange', handleFullscreenChange);
    return () => document.removeEventListener('fullscreenchange', handleFullscreenChange);
  }, []);

  // Touch/swipe handlers
  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;

    const touchEndX = e.changedTouches[0].clientX;
    const delta = touchStartX.current - touchEndX;

    if (Math.abs(delta) > 50) {
      if (delta > 0) {
        nextSlide();
      } else {
        prevSlide();
      }
    }

    touchStartX.current = null;
  };

  const renderSlide = (slide: Slide) => {
    switch (slide.type) {
      case 'cover':
        return <CoverSlide slide={slide} />;
      case 'impact':
        return <ImpactSlide slide={slide} />;
      case 'section-divider':
        return <SectionDivider slide={slide} />;
      case 'two-column':
        return <TwoColumn slide={slide} />;
      case 'four-card-grid':
        return <FourCardGrid slide={slide} />;
      case 'timeline':
        return <TimelineSlide slide={slide} />;
      case 'code':
        return <CodeSlide slide={slide} />;
      case 'quote':
        return <QuoteSlide slide={slide} />;
      case 'steps-list':
        return <StepsList slide={slide} />;
      case 'diagram':
        return <DiagramSlide slide={slide} />;
      case 'qa':
        return <QASlide slide={slide} />;
      default:
        return <div className="text-white">Unknown slide type</div>;
    }
  };

  const progress = ((currentSlide + 1) / slides.length) * 100;
  const current = slides[currentSlide];

  return (
    <div
      className="h-screen w-screen bg-background overflow-hidden flex flex-col select-none"
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      {/* Progress bar */}
      <div className="h-1 w-full bg-card">
        <Progress
          value={progress}
          className="h-1 rounded-none bg-card [&>div]:bg-accent [&>div]:transition-all [&>div]:duration-500"
        />
      </div>

      {/* Slide content */}
      <div
        key={slideKey}
        ref={slideRef}
        className="flex-1 overflow-hidden"
      >
        {renderSlide(current)}
      </div>

      {/* Bottom bar */}
      <div className="h-12 px-6 flex items-center justify-between border-t border-white/5 bg-card/50 backdrop-blur-sm">
        <span className="text-muted text-sm truncate max-w-[50%]">
          {current.title}
        </span>
        <div className="flex items-center gap-4">
          <span className="text-muted text-sm hidden md:inline">
            <kbd className="px-1.5 py-0.5 bg-card rounded text-xs border border-white/10">G</kbd> grid |{' '}
            <kbd className="px-1.5 py-0.5 bg-card rounded text-xs border border-white/10">F</kbd> fullscreen |{' '}
            <kbd className="px-1.5 py-0.5 bg-card rounded text-xs border border-white/10">Space</kbd> next
          </span>
          <span className="text-accent font-mono font-bold">
            {String(currentSlide + 1).padStart(2, '0')} / {String(slides.length).padStart(2, '0')}
          </span>
        </div>
      </div>

      {/* Grid overlay */}
      {showGrid && (
        <SlideGrid
          slides={slides}
          currentSlide={currentSlide}
          onSelectSlide={goToSlide}
          onClose={() => setShowGrid(false)}
        />
      )}
    </div>
  );
}
