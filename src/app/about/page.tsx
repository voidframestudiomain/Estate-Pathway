import type { Metadata } from "next";
import Link from "next/link";
import { siteConfig } from "@/lib/realestate/config";

export const metadata: Metadata = {
  title: "About",
  description: "Who we are and how we work.",
};

const STATS = [
  ["₹2,400 Cr+", "Transactions closed"],
  ["750+", "Families moved"],
  ["6", "Cities covered"],
  ["4.9★", "Average client rating"],
];

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-3xl space-y-12 px-5 pb-24 pt-28 sm:px-8 sm:pt-32">
      <div>
        <p className="label">The practice</p>
        <h1 className="font-display mt-2 text-4xl sm:text-6xl">
          About {siteConfig.name}
        </h1>
        <p className="mt-4 leading-relaxed text-neutral-700">
          {siteConfig.name} is a boutique brokerage built on a simple idea:
          fewer, better listings. Every property we publish is physically
          verified by our team — title checked, photos taken by us, pricing
          benchmarked against real closed transactions, not asking prices.
        </p>
        <p className="mt-4 leading-relaxed text-neutral-700">
          Whether it&apos;s a first apartment, a holiday villa, or a commercial
          investment, one specialist owns your search end-to-end — from
          shortlist to registration.
        </p>
      </div>

      <dl className="grid grid-cols-2 gap-6 border-y hairline py-10 sm:grid-cols-4">
        {STATS.map(([value, label]) => (
          <div key={label} className="text-center">
            <dd className="text-2xl font-bold">{value}</dd>
            <dt className="mt-1 text-xs text-neutral-500">{label}</dt>
          </div>
        ))}
      </dl>

      <div className="text-center">
        <Link
          href="/properties"
          className="inline-block bg-black px-8 py-4 text-sm font-medium text-white transition hover:bg-neutral-800"
        >
          Browse listings
        </Link>
      </div>
    </div>
  );
}
