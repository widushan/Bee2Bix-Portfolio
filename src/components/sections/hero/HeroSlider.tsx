"use client";

import React, { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import { HeroSlideOne } from "./HeroSlideOne";
import { HeroSlideTwo } from "./HeroSlideTwo";
import { HeroSlideThree } from "./HeroSlideThree";
import { HeroSlideFour } from "./HeroSlideFour";

const SLIDE_INTERVAL_MS = 4500;
const SWIPE_THRESHOLD_PX = 45;

const slides = [
  {
    id: "ecosystem",
    label: "Smart Platform",
    component: HeroSlideOne,
  },
  {
    id: "inventory",
    label: "Stock & Orders",
    component: HeroSlideTwo,
  },
  {
    id: "portals",
    label: "3-Portal Flow",
    component: HeroSlideThree,
  },
  {
    id: "fulfillment",
    label: "Multi-Industry",
    component: HeroSlideFour,
  },
] as const;

export function HeroSlider() {
  const [activeIndex, setActiveIndex] = useState(0);
  const touchStartX = useRef<number | null>(null);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setActiveIndex((prev) => (prev + 1) % slides.length);
    }, SLIDE_INTERVAL_MS);

    return () => window.clearTimeout(timer);
  }, [activeIndex]);

  const handleTouchStart = (e: React.TouchEvent<HTMLElement>) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: React.TouchEvent<HTMLElement>) => {
    if (touchStartX.current === null) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
    const deltaX = touchStartX.current - endX;
    touchStartX.current = null;

    if (Math.abs(deltaX) < SWIPE_THRESHOLD_PX) return;
    if (deltaX > 0) {
      setActiveIndex((prev) => (prev + 1) % slides.length);
    } else {
      setActiveIndex((prev) => (prev - 1 + slides.length) % slides.length);
    }
  };

  return (
    <section
      id="hero"
      aria-label="Bee2Bix Platform Highlights"
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      className="relative scroll-mt-16 overflow-hidden bg-hero-mesh pb-6 pt-2 sm:scroll-mt-20 sm:pt-4"
    >
      {/* Sliding Track */}
      <div className="overflow-hidden">
        <div
          className="flex items-start transition-transform duration-700 ease-in-out"
          style={{ transform: `translateX(-${activeIndex * 100}%)` }}
        >
          {slides.map((slide, index) => {
            const SlideComponent = slide.component;
            const isActive = index === activeIndex;
            return (
              <div
                key={slide.id}
                aria-hidden={!isActive}
                className={cn(
                  "w-full shrink-0 transition-opacity duration-500",
                  isActive ? "opacity-100" : "max-h-0 overflow-hidden opacity-0 lg:max-h-none"
                )}
              >
                <SlideComponent />
              </div>
            );
          })}
        </div>
      </div>

      {/* Bottom Dot Indicators */}
      <div className="mt-3 flex items-center justify-center gap-2.5 sm:mt-2">
        {slides.map((slide, index) => {
          const isActive = index === activeIndex;
          return (
            <button
              key={slide.id}
              type="button"
              onClick={() => setActiveIndex(index)}
              aria-label={`Go to slide ${index + 1}: ${slide.label}`}
              className={cn(
                "h-2.5 rounded-full transition-all duration-300",
                isActive ? "w-9 bg-honey" : "w-2.5 bg-navy/20 hover:bg-navy/40"
              )}
            />
          );
        })}
      </div>
    </section>
  );
}
