"use client";

import { useRef, useState } from "react";
import { usePinProgress } from "./useScrollProgress";

const STEPS = [
  {
    num: "01",
    title: "The brief",
    body: "One long conversation. Budget, neighbourhoods, non-negotiables, and the things you don't know to ask yet. We take notes so you never repeat yourself.",
  },
  {
    num: "02",
    title: "The shortlist",
    body: "Five homes, not fifty. Each one walked by your advisor first — title checked, seller verified, priced against real closed transactions.",
  },
  {
    num: "03",
    title: "The visits",
    body: "Unhurried viewings, honest flaws included. Then we negotiate with data — comparable sales, days on market, seller motivation.",
  },
  {
    num: "04",
    title: "The keys",
    body: "Diligence, paperwork, registration. Your advisor sits beside you at the registrar's table, and hands you the keys after.",
  },
];

/**
 * Pinned narrative scene: the chapter locks to the viewport and scrolling
 * advances the four steps — the story of a purchase, told in place.
 */
export default function ProcessChapter() {
  const outer = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const bar = useRef<HTMLDivElement>(null);

  usePinProgress(outer, (p) => {
    setActive(Math.min(STEPS.length - 1, Math.floor(p * STEPS.length)));
    if (bar.current) bar.current.style.transform = `scaleY(${p})`;
  });

  return (
    <div ref={outer} className="h-[320vh]">
      <div className="sticky top-0 flex h-svh items-center overflow-hidden">
        <div className="mx-auto grid w-full max-w-[1600px] gap-12 px-5 sm:px-10 md:grid-cols-12">
          {/* Left: chapter heading + progress rail */}
          <div className="flex gap-8 md:col-span-5">
            <div className="relative hidden w-px bg-[--line] md:block">
              <div
                ref={bar}
                className="absolute inset-x-0 top-0 h-full origin-top bg-[--ink]"
                style={{ transform: "scaleY(0)" }}
              />
            </div>
            <div>
              <p className="index-num">Chapter 04 — The process</p>
              <h2 className="font-display mt-6 text-4xl sm:text-6xl">
                How a home
                <br />
                actually happens
              </h2>
              <p className="mt-6 max-w-sm text-[13px] leading-relaxed text-neutral-500">
                Four steps, one advisor, no handoffs. Scroll to walk through it.
              </p>
            </div>
          </div>

          {/* Right: steps */}
          <div className="md:col-span-7">
            {STEPS.map((step, i) => {
              const isActive = i === active;
              const isPast = i < active;
              return (
                <div
                  key={step.num}
                  className={`border-b hairline py-6 transition-all duration-500 ${
                    isActive ? "opacity-100" : isPast ? "opacity-35" : "opacity-20"
                  }`}
                >
                  <div className="flex items-baseline gap-6">
                    <span
                      className={`font-display text-2xl transition-all duration-500 sm:text-4xl ${
                        isActive ? "text-[--ink]" : "text-neutral-400"
                      }`}
                    >
                      {step.num}
                    </span>
                    <div>
                      <h3 className="font-display text-2xl sm:text-3xl">
                        {step.title}
                      </h3>
                      <p
                        className={`mt-3 max-w-lg overflow-hidden text-[13px] leading-relaxed text-neutral-500 transition-all duration-700 ${
                          isActive ? "max-h-32 opacity-100" : "max-h-0 opacity-0"
                        }`}
                      >
                        {step.body}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
