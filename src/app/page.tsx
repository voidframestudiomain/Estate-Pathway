import Image from "next/image";
import Link from "next/link";
import { Suspense } from "react";
import {
  getFeaturedProperties,
  getProperties,
  getCities,
  getAgents,
} from "@/lib/realestate/data";
import { siteConfig } from "@/lib/realestate/config";
import SearchFilters from "@/components/SearchFilters";
import Reveal from "@/components/motion/Reveal";
import Marquee from "@/components/motion/Marquee";
import CountUp from "@/components/motion/CountUp";
import Parallax from "@/components/motion/Parallax";
import WordReveal from "@/components/motion/WordReveal";
import ScrollProgressBar from "@/components/motion/ScrollProgressBar";
import ChapterNav from "@/components/motion/ChapterNav";
import HorizontalShowcase from "@/components/motion/HorizontalShowcase";
import ProcessChapter from "@/components/motion/ProcessChapter";

const CHAPTERS = [
  { id: "prologue", label: "Prologue" },
  { id: "practice", label: "The practice" },
  { id: "portfolio", label: "The portfolio" },
  { id: "cities", label: "The cities" },
  { id: "process", label: "The process" },
  { id: "people", label: "The people" },
  { id: "epilogue", label: "Begin" },
];

const STATS: Array<{ value: number; prefix?: string; suffix?: string; label: string }> = [
  { value: 2400, prefix: "₹", suffix: " Cr+", label: "Transactions closed" },
  { value: 750, suffix: "+", label: "Families moved" },
  { value: 6, label: "Cities covered" },
  { value: 98, suffix: "%", label: "Clients who refer us" },
];

const TICKER = [
  "Verified listings",
  "Zero spam",
  "RERA registered",
  "Since 2011",
  "One advisor, end to end",
];

export default async function HomePage() {
  const [featured, all, cities, agents] = await Promise.all([
    getFeaturedProperties(5),
    getProperties({ sort: "newest" }),
    getCities(),
    getAgents(),
  ]);

  const cityCounts = cities.map(
    (city) =>
      [city, all.filter((p) => p.city === city).length] as [string, number]
  );

  const px = "px-5 sm:px-10";
  const wrap = `mx-auto max-w-[1600px] ${px}`;

  return (
    <div>
      <ScrollProgressBar />
      <ChapterNav chapters={CHAPTERS} />

      {/* ————— PROLOGUE · full-bleed hero ————— */}
      <section id="prologue" className="relative flex min-h-svh flex-col justify-end">
        <Image
          src="https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=2400&q=80"
          alt="Residence at dusk"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-black/30" />
        <div className={`relative w-full max-w-[1600px] self-center pb-10 ${px}`}>
          <p className="label mb-6 !text-white/60">
            A short story about finding home
          </p>
          <h1 className="font-display text-[15vw] leading-[0.95] text-white sm:text-[9.5vw]">
            <span className="hero-line">
              <span>{siteConfig.name.split(" ")[0]}</span>
            </span>
            <span className="hero-line">
              <span>{siteConfig.name.split(" ").slice(1).join(" ") || "Estates"}</span>
            </span>
          </h1>
          <div className="mt-6 flex flex-wrap items-end justify-between gap-4 border-t border-white/25 pt-5 text-white">
            <p className="max-w-sm text-[13px] leading-relaxed text-white/75">
              Estate advisory for considered buyers — verified homes, honest
              pricing, one specialist from shortlist to registration.
            </p>
            <p className="label !text-white/60">Scroll ↓</p>
          </div>
        </div>
      </section>

      {/* ————— CHAPTER 01 · The practice ————— */}
      <section id="practice" className={`${wrap} grid gap-14 py-32 md:grid-cols-12`}>
        <Reveal className="md:col-span-4">
          <p className="index-num">Chapter 01 — The practice</p>
          <p className="mt-6 text-[13px] leading-relaxed text-neutral-500">
            Established 2011
            <br />
            Mumbai · Bengaluru · NCR · Pune · Goa · Jaipur
          </p>
        </Reveal>
        <div className="md:col-span-8">
          <WordReveal
            as="h2"
            className="font-display max-w-3xl text-3xl sm:text-5xl"
            text="Every home here has been walked by our own team. Title verified, photographed by us, priced against what actually sold — not what was asked."
          />
          <Reveal delay={200} className="mt-14">
            <div className="border-t hairline">
              {(
                [
                  ["01", "Buy", "Verified residences, benchmarked against real closed prices"],
                  ["02", "Sell", "Considered sales — our photography, our diligence, your terms"],
                  ["03", "Rent", "Homes worth staying in, leases without surprises"],
                  ["04", "Invest", "Yield-first commercial and land advisory"],
                ] as const
              ).map(([num, title, desc]) => (
                <div
                  key={num}
                  className="ledger-row grid grid-cols-12 items-baseline gap-4 border-b hairline py-5"
                >
                  <span className="index-num col-span-2 sm:col-span-1">{num}</span>
                  <span className="font-display col-span-10 text-xl sm:col-span-3 sm:text-2xl">
                    {title}
                  </span>
                  <span className="col-span-12 text-[13px] text-neutral-500 sm:col-span-8">
                    {desc}
                  </span>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* Parallax interlude */}
      <Parallax className="relative h-[70vh]" strength={90}>
        <Image
          src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=2400&q=80"
          alt="Light-filled living room"
          fill
          sizes="100vw"
          className="object-cover"
        />
      </Parallax>

      <Marquee items={TICKER} />

      {/* ————— CHAPTER 02 · The portfolio (pinned horizontal) ————— */}
      <section id="portfolio" className="pt-32">
        <div className={wrap}>
          <Reveal>
            <p className="index-num">Chapter 02 — The portfolio</p>
            <h2 className="font-display mt-6 max-w-4xl text-4xl sm:text-6xl">
              Five homes we&apos;d buy ourselves
            </h2>
            <p className="mt-6 max-w-sm text-[13px] leading-relaxed text-neutral-500">
              Keep scrolling — the portfolio moves with you.
            </p>
          </Reveal>
        </div>
        <HorizontalShowcase properties={featured} />
      </section>

      {/* ————— Search — an intermission ————— */}
      <section className={`${wrap} py-32`}>
        <Reveal>
          <p className="index-num">Intermission — Your turn</p>
          <h2 className="font-display mt-6 text-4xl sm:text-6xl">
            Search the portfolio
          </h2>
        </Reveal>
        <Reveal delay={120} className="mt-10">
          <Suspense>
            <SearchFilters cities={cities} />
          </Suspense>
        </Reveal>
      </section>

      {/* ————— CHAPTER 03 · The cities ————— */}
      <section id="cities" className={`${wrap} pb-32`}>
        <Reveal>
          <p className="index-num border-t hairline pt-6">
            Chapter 03 — The cities
          </p>
          <WordReveal
            as="h2"
            className="font-display mt-6 max-w-3xl text-3xl sm:text-5xl"
            text="Six cities. We only work where we can walk every street ourselves."
          />
        </Reveal>
        <div className="mt-12">
          {cityCounts.map(([city, count], i) => (
            <Reveal key={city} delay={i * 60}>
              <Link
                href={`/properties?city=${encodeURIComponent(city)}`}
                className="ledger-row group flex items-baseline justify-between border-b hairline py-5"
              >
                <span className="font-display text-2xl sm:text-4xl">{city}</span>
                <span className="text-[13px] text-neutral-500">
                  {count} listing{count === 1 ? "" : "s"}
                  <span className="ml-3 inline-block transition-transform group-hover:translate-x-1">
                    →
                  </span>
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ————— CHAPTER 04 · The process (pinned steps) ————— */}
      <section id="process" className="border-y hairline bg-white">
        <ProcessChapter />
      </section>

      {/* ————— Stats ————— */}
      <section className={`${wrap} py-32`}>
        <Reveal>
          <p className="index-num">In numbers</p>
        </Reveal>
        <dl className="mt-10 grid grid-cols-2 gap-y-14 md:grid-cols-4">
          {STATS.map((stat, i) => (
            <Reveal key={stat.label} delay={i * 90}>
              <div className="border-l hairline pl-6">
                <dd className="font-display text-4xl sm:text-6xl">
                  <CountUp
                    value={stat.value}
                    prefix={stat.prefix ?? ""}
                    suffix={stat.suffix ?? ""}
                  />
                </dd>
                <dt className="label mt-3">{stat.label}</dt>
              </div>
            </Reveal>
          ))}
        </dl>
      </section>

      {/* ————— CHAPTER 05 · The people ————— */}
      <section id="people" className="border-t hairline bg-white py-32">
        <div className={wrap}>
          <Reveal>
            <p className="index-num">Chapter 05 — The people</p>
            <h2 className="font-display mt-6 text-4xl sm:text-6xl">
              Advisors, not brokers
            </h2>
          </Reveal>
          <div className="mt-14 grid grid-cols-2 gap-6 md:grid-cols-4">
            {agents.map((agent, i) => (
              <Reveal key={agent.id} delay={i * 90}>
                <Link
                  href={`/agent/${agent.slug}`}
                  className="img-gray img-zoom group block"
                >
                  <div className="relative aspect-[3/4] overflow-hidden bg-neutral-100">
                    <Image
                      src={agent.photo}
                      alt={agent.name}
                      fill
                      sizes="(max-width: 768px) 50vw, 25vw"
                      className="object-cover"
                    />
                  </div>
                  <div className="flex items-baseline justify-between border-b hairline pb-3 pt-3">
                    <p className="text-sm font-medium">{agent.name}</p>
                    <span className="index-num">0{i + 1}</span>
                  </div>
                  <p className="label mt-2">{agent.title}</p>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ————— EPILOGUE · CTA ————— */}
      <section id="epilogue" className={`${wrap} py-40`}>
        <Reveal>
          <p className="index-num">Epilogue — Your move</p>
        </Reveal>
        <WordReveal
          as="h2"
          className="font-display mt-8 max-w-5xl text-4xl leading-[1.05] sm:text-7xl"
          text="The next chapter is the one where you get the keys."
        />
        <Reveal delay={250}>
          <div className="mt-12 flex flex-wrap gap-4">
            <Link
              href="/properties"
              className="border border-[--ink] bg-[--ink] px-10 py-4 text-[13px] font-medium text-white transition-colors hover:bg-transparent hover:text-[--ink]"
            >
              Browse the portfolio
            </Link>
            <Link
              href="/contact"
              className="border border-[--ink] px-10 py-4 text-[13px] font-medium transition-colors hover:bg-[--ink] hover:text-white"
            >
              Talk to an agent
            </Link>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
