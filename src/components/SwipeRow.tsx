import React, { useCallback, useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface SwipeRowProps {
  children: React.ReactNode[];
  /** Responsive card width + flex sizing classes across phone/tablet/laptop */
  cardWidthClass?: string;
  /** Gap class between cards */
  gapClass?: string;
  ariaLabel?: string;
}

/**
 * Horizontal snap-scroll carousel across phone, tablet, and laptop viewports.
 * - Mobile (< 768px): 86vw max cards, snap-center, 16px container/gap spacing,
 *   and compact left/right arrows placed outside the card text area alongside dots.
 * - Tablet & Laptop (>= 768px): multi-card track with side arrow controls.
 */
export const SwipeRow: React.FC<SwipeRowProps> = ({
  children,
  cardWidthClass = 'w-[86vw] max-w-[86vw] md:max-w-none md:w-[46%] lg:w-[32%]',
  gapClass = 'gap-4 md:gap-5',
  ariaLabel,
}) => {
  const scrollerRef = useRef<HTMLDivElement | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(false);
  const count = children.length;

  const updateScrollState = useCallback(() => {
    const el = scrollerRef.current;
    if (!el) return;

    const maxScroll = el.scrollWidth - el.clientWidth;
    setCanScrollLeft(el.scrollLeft > 2);
    setCanScrollRight(maxScroll - el.scrollLeft > 2);

    const isMobile = window.innerWidth < 768;
    const padLeft = parseFloat(window.getComputedStyle(el).paddingLeft) || 0;
    const elRect = el.getBoundingClientRect();
    const anchorX = isMobile ? elRect.left + elRect.width / 2 : elRect.left + padLeft;
    const cards = Array.from(el.children) as HTMLElement[];

    let closestIdx = 0;
    let closestDist = Infinity;
    cards.forEach((card, idx) => {
      const rect = card.getBoundingClientRect();
      const cardAnchor = isMobile ? rect.left + rect.width / 2 : rect.left;
      const dist = Math.abs(cardAnchor - anchorX);
      if (dist < closestDist) {
        closestDist = dist;
        closestIdx = idx;
      }
    });
    setActiveIndex(closestIdx);
  }, []);

  useEffect(() => {
    const el = scrollerRef.current;
    if (!el) return;

    updateScrollState();

    el.addEventListener('scroll', updateScrollState, { passive: true });
    window.addEventListener('resize', updateScrollState, { passive: true });

    let ro: ResizeObserver | null = null;
    if ('ResizeObserver' in window) {
      ro = new ResizeObserver(updateScrollState);
      ro.observe(el);
    }

    return () => {
      el.removeEventListener('scroll', updateScrollState);
      window.removeEventListener('resize', updateScrollState);
      ro?.disconnect();
    };
  }, [count, updateScrollState]);

  const scrollToIndex = (idx: number) => {
    const el = scrollerRef.current;
    if (!el) return;
    const cards = Array.from(el.children) as HTMLElement[];
    const clamped = Math.max(0, Math.min(cards.length - 1, idx));
    const target = cards[clamped];
    if (!target) return;

    const isMobile = window.innerWidth < 768;
    const elRect = el.getBoundingClientRect();
    const targetRect = target.getBoundingClientRect();

    let delta: number;
    if (isMobile) {
      delta =
        targetRect.left +
        targetRect.width / 2 -
        (elRect.left + elRect.width / 2);
    } else {
      const padLeft = parseFloat(window.getComputedStyle(el).paddingLeft) || 0;
      delta = targetRect.left - elRect.left - padLeft;
    }

    el.scrollBy({ left: delta, behavior: 'smooth' });
    setActiveIndex(clamped);
  };

  const scrollStep = (direction: -1 | 1) => {
    scrollToIndex(activeIndex + direction);
  };

  const showControls = count > 1 && (canScrollLeft || canScrollRight);

  return (
    <div>
      <div className="relative">
        {/* Desktop / Tablet left arrow (hidden on mobile so it never covers card text) */}
        <button
          type="button"
          onClick={() => scrollStep(-1)}
          disabled={!canScrollLeft}
          aria-label={`Scroll ${ariaLabel ?? 'items'} left`}
          className={`hidden md:flex absolute -left-4 lg:-left-5 top-1/2 -translate-y-1/2 z-20 h-10 w-10 items-center justify-center rounded-full border bg-[#0e1015]/92 backdrop-blur-md shadow-[0_8px_24px_rgba(0,0,0,0.65)] transition-all duration-200 ${
            canScrollLeft
              ? 'border-[#2f3444] text-[#f4f2ec] hover:border-[#e8a838] hover:text-[#e8a838] hover:bg-[#151821] active:scale-95 cursor-pointer'
              : 'border-[#1e212b] text-[#555968] opacity-35 cursor-not-allowed'
          }`}
        >
          <ChevronLeft className="h-5 w-5" />
        </button>

        {/* Scrollable track */}
        <div
          ref={scrollerRef}
          aria-label={ariaLabel}
          className={`-mx-4 px-4 md:mx-0 md:px-0 pt-2 pb-3 -mt-2 flex ${gapClass} overflow-x-auto snap-x snap-mandatory no-scrollbar scroll-smooth after:content-[''] after:w-2 after:shrink-0 md:after:hidden`}
        >
          {children.map((child, idx) => (
            <div
              key={idx}
              className={`${cardWidthClass} min-w-0 shrink-0 snap-center md:snap-start flex flex-col`}
            >
              {child}
            </div>
          ))}
        </div>

        {/* Desktop / Tablet right arrow */}
        <button
          type="button"
          onClick={() => scrollStep(1)}
          disabled={!canScrollRight}
          aria-label={`Scroll ${ariaLabel ?? 'items'} right`}
          className={`hidden md:flex absolute -right-4 lg:-right-5 top-1/2 -translate-y-1/2 z-20 h-10 w-10 items-center justify-center rounded-full border bg-[#0e1015]/92 backdrop-blur-md shadow-[0_8px_24px_rgba(0,0,0,0.65)] transition-all duration-200 ${
            canScrollRight
              ? 'border-[#2f3444] text-[#f4f2ec] hover:border-[#e8a838] hover:text-[#e8a838] hover:bg-[#151821] active:scale-95 cursor-pointer'
              : 'border-[#1e212b] text-[#555968] opacity-35 cursor-not-allowed'
          }`}
        >
          <ChevronRight className="h-5 w-5" />
        </button>
      </div>

      {/* Mobile controls (smaller arrows on sides outside card/text area + center dots) & Desktop dots */}
      {showControls && (
        <div className="mt-3 flex items-center justify-between md:justify-center gap-3">
          <button
            type="button"
            onClick={() => scrollStep(-1)}
            disabled={!canScrollLeft}
            aria-label={`Scroll ${ariaLabel ?? 'items'} left`}
            className={`flex md:hidden h-8 w-8 items-center justify-center rounded-full border bg-[#0e1015] transition-all duration-200 shrink-0 ${
              canScrollLeft
                ? 'border-[#2f3444] text-[#f4f2ec] active:scale-95 hover:border-[#e8a838] hover:text-[#e8a838]'
                : 'border-[#1e212b] text-[#555968] opacity-35 cursor-not-allowed'
            }`}
          >
            <ChevronLeft className="h-4 w-4" />
          </button>

          <div
            className="flex items-center justify-center gap-2"
            role="tablist"
            aria-label="Slide navigation"
          >
            {children.map((_, idx) => {
              const active = idx === activeIndex;
              return (
                <button
                  key={idx}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  aria-label={`Show card ${idx + 1} of ${count}`}
                  onClick={() => scrollToIndex(idx)}
                  className={`h-1.5 rounded-full transition-all duration-300 ${
                    active ? 'w-6 bg-[#e8a838]' : 'w-1.5 bg-[#333746] hover:bg-[#4c5166]'
                  }`}
                />
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => scrollStep(1)}
            disabled={!canScrollRight}
            aria-label={`Scroll ${ariaLabel ?? 'items'} right`}
            className={`flex md:hidden h-8 w-8 items-center justify-center rounded-full border bg-[#0e1015] transition-all duration-200 shrink-0 ${
              canScrollRight
                ? 'border-[#2f3444] text-[#f4f2ec] active:scale-95 hover:border-[#e8a838] hover:text-[#e8a838]'
                : 'border-[#1e212b] text-[#555968] opacity-35 cursor-not-allowed'
            }`}
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      )}
    </div>
  );
};
