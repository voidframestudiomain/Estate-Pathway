"use client";

import { useEffect, useRef, useState } from "react";
import { usePinProgress, prefersReducedMotion } from "./useScrollProgress";
import { Property } from "@/types/realestate";
import PropertyCard from "@/components/PropertyCard";

/**
 * Pinned horizontal-scroll portfolio: the section pins to the viewport and
 * vertical scroll drives the card track sideways. Falls back to a plain
 * vertical grid for reduced-motion users.
 */
export default function HorizontalShowcase({
  properties,
}: {
  properties: Property[];
}) {
  const outer = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const counter = useRef<HTMLSpanElement>(null);
  const [staticFallback, setStaticFallback] = useState(false);

  useEffect(() => {
    setStaticFallback(prefersReducedMotion());
  }, []);

  usePinProgress(outer, (p) => {
    const t = track.current;
    if (!t) return;
    const distance = t.scrollWidth - window.innerWidth;
    t.style.transform = `translate3d(${-p * distance}px, 0, 0)`;
    if (counter.current) {
      const i = Math.min(
        properties.length,
        Math.max(1, Math.round(p * (properties.length - 1)) + 1)
      );
      counter.current.textContent = `0${i}`;
    }
  });

  if (staticFallback) {
    return (
      <div className="mx-auto grid max-w-[1600px] grid-cols-1 gap-x-8 gap-y-16 px-5 sm:grid-cols-2 sm:px-10">
        {properties.map((property, i) => (
          <PropertyCard key={property.id} property={property} index={i + 1} />
        ))}
      </div>
    );
  }

  return (
    <div ref={outer} style={{ height: `${properties.length * 90}vh` }}>
      <div className="sticky top-0 flex h-svh flex-col justify-center overflow-hidden">
        <div className="pointer-events-none absolute left-5 top-24 z-10 sm:left-10">
          <span className="index-num">
            <span ref={counter}>01</span> / 0{properties.length}
          </span>
        </div>
        <div
          ref={track}
          className="flex w-max items-center gap-8 pl-5 pr-[20vw] will-change-transform sm:pl-10"
        >
          {properties.map((property, i) => (
            <div
              key={property.id}
              className="w-[82vw] shrink-0 sm:w-[46vw] lg:w-[36vw]"
            >
              <PropertyCard property={property} index={i + 1} />
            </div>
          ))}
          <div className="flex w-[24vw] shrink-0 items-center">
            <a href="/properties" className="link-sweep text-[13px]">
              All listings ↗
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
