"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";

const PROPERTY_TYPES = [
  ["", "Any type"],
  ["apartment", "Apartment"],
  ["house", "House"],
  ["villa", "Villa"],
  ["penthouse", "Penthouse"],
  ["plot", "Plot"],
  ["commercial", "Commercial"],
] as const;

const SORTS = [
  ["newest", "Newest first"],
  ["price-asc", "Price: low to high"],
  ["price-desc", "Price: high to low"],
] as const;

export default function SearchFilters({ cities }: { cities: string[] }) {
  const router = useRouter();
  const params = useSearchParams();

  const [listingType, setListingType] = useState(params.get("type") ?? "");
  const [propertyType, setPropertyType] = useState(params.get("ptype") ?? "");
  const [city, setCity] = useState(params.get("city") ?? "");
  const [maxPrice, setMaxPrice] = useState(params.get("max") ?? "");
  const [minBeds, setMinBeds] = useState(params.get("beds") ?? "");
  const [sort, setSort] = useState(params.get("sort") ?? "newest");
  const [query, setQuery] = useState(params.get("q") ?? "");

  const apply = (e?: React.FormEvent) => {
    e?.preventDefault();
    const next = new URLSearchParams();
    if (listingType) next.set("type", listingType);
    if (propertyType) next.set("ptype", propertyType);
    if (city) next.set("city", city);
    if (maxPrice) next.set("max", maxPrice);
    if (minBeds) next.set("beds", minBeds);
    if (sort && sort !== "newest") next.set("sort", sort);
    if (query.trim()) next.set("q", query.trim());
    router.push(`/properties?${next.toString()}`);
  };

  const select =
    "rounded-none border-0 border-b border-neutral-300 bg-transparent px-1 py-2 text-sm outline-none transition focus:border-black";

  return (
    <form
      onSubmit={apply}
      className="flex flex-wrap items-center gap-4 border hairline bg-white p-5 shadow-[0_20px_60px_-30px_rgba(0,0,0,0.25)]"
    >
      <input
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search locality, city..."
        aria-label="Search properties"
        className={`${select} min-w-44 flex-1`}
      />
      <select aria-label="Buy or rent" value={listingType} onChange={(e) => setListingType(e.target.value)} className={select}>
        <option value="">Buy or Rent</option>
        <option value="sale">Buy</option>
        <option value="rent">Rent</option>
      </select>
      <select aria-label="Property type" value={propertyType} onChange={(e) => setPropertyType(e.target.value)} className={select}>
        {PROPERTY_TYPES.map(([value, label]) => (
          <option key={value} value={value}>{label}</option>
        ))}
      </select>
      <select aria-label="City" value={city} onChange={(e) => setCity(e.target.value)} className={select}>
        <option value="">Any city</option>
        {cities.map((c) => (
          <option key={c} value={c}>{c}</option>
        ))}
      </select>
      <select aria-label="Minimum bedrooms" value={minBeds} onChange={(e) => setMinBeds(e.target.value)} className={select}>
        <option value="">Any beds</option>
        {[1, 2, 3, 4, 5].map((n) => (
          <option key={n} value={n}>{n}+ beds</option>
        ))}
      </select>
      <input
        type="number"
        min={0}
        value={maxPrice}
        onChange={(e) => setMaxPrice(e.target.value)}
        placeholder="Max price"
        aria-label="Maximum price"
        className={`${select} w-32`}
      />
      <select aria-label="Sort" value={sort} onChange={(e) => setSort(e.target.value)} className={select}>
        {SORTS.map(([value, label]) => (
          <option key={value} value={value}>{label}</option>
        ))}
      </select>
      <button
        type="submit"
        className="bg-black px-7 py-2.5 text-sm font-medium text-white transition hover:bg-neutral-700"
      >
        Search
      </button>
    </form>
  );
}
