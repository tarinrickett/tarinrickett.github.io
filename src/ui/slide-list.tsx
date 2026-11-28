'use client';
import { useCallback, useEffect, useRef, useState } from 'react';

interface SlideListProps {
  children: React.ReactNode;
  scrollAmount?: number;
  title?: string;
}

const SlideListButton = ({
  direction,
  onClick,
  disabled,
}: {
  direction: 'left' | 'right';
  onClick: () => void;
  disabled?: boolean;
}) => (
  <button
      onClick={onClick}
      disabled={disabled}
      className={`slide-list__button--${direction} p-2 rounded-md ${
        disabled
          ? 'opacity-30 cursor-default'
          : 'hover:cursor-pointer hover:bg-accent'
      }`}
      aria-label={`Scroll ${direction}`}
    >
      {direction === 'left' ? '←' : '→'}
    </button>
);

export const SlideList = ({
  children,
  scrollAmount = 526,
  title 
}: SlideListProps) => {
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(false);

  const updateEdges = useCallback(() => {
    const el = scrollContainerRef.current;
    if (!el) return;
    setCanScrollLeft(el.scrollLeft > 1);
    setCanScrollRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 1);
  }, []);

  useEffect(() => {
    const el = scrollContainerRef.current;
    if (!el) return;
    updateEdges();
    el.addEventListener('scroll', updateEdges, { passive: true });
    const observer = new ResizeObserver(updateEdges);
    observer.observe(el);
    return () => {
      el.removeEventListener('scroll', updateEdges);
      observer.disconnect();
    };
  }, [updateEdges]);

  const scroll = (direction: 'left' | 'right') => {
    if (!scrollContainerRef.current) return;
    
    const el = scrollContainerRef.current;
    const first = el.firstElementChild as HTMLElement | null;
    const gap = parseFloat(getComputedStyle(el).columnGap) || 0;
    const step = first ? first.offsetWidth + gap : scrollAmount;
    const scrollValue = direction === 'left' ? -step : step;
    el.scrollBy({
      left: scrollValue,
      behavior: 'smooth'
    });
  };

  return (
    <div className="slide-list">
      <div className="slide-list__header flex flex-row justify-between items-center mb-4">
        <h2>{title}</h2>
        <div className="slide-list__button-container shrink-0">
            <SlideListButton
              direction="left"
              onClick={() => scroll('left')}
              disabled={!canScrollLeft}
            />
            <SlideListButton
                direction="right"
                onClick={() => scroll('right')}
                disabled={!canScrollRight}
            />
        </div>
      </div>
      <div
        className="slide-list__container flex gap-4 overflow-x-auto scroll-smooth snap-x snap-mandatory scrollbar-hide"
        ref={scrollContainerRef}
      >
        {children}
      </div>
    </div>
  );
};
