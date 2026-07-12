import type { Metadata } from "next";
import { Suspense } from "react";
import { getProperties, getCities } from "@/lib/realestate/data";
import {
  ListingType,
  PropertyType,
  PropertyFilters,
} from "@/types/realestate";
import PropertyGrid from "@/components/PropertyGrid";
import SearchFilters from "@/components/SearchFilters";

export const metadata: Metadata = {
  title: "Properties",
  description: "Search homes, villas, plots and commercial spaces for sale and rent.",
};

const LISTING_TYPES = new Set(["sale", "rent"]);
const PROPERTY_TYPES = new Set([
  "apartment", "house", "villa", "penthouse", "plot", "commercial",
]);

export default async function PropertiesPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const params = await searchParams;
  const str = (v: string | string[] | undefined) =>
    typeof v === "string" ? v : undefined;

  const filters: PropertyFilters = {};
  const type = str(params.type);
  if (type && LISTING_TYPES.has(type)) filters.listingType = type as ListingType;
  const ptype = str(params.ptype);
  if (ptype && PROPERTY_TYPES.has(ptype)) filters.propertyType = ptype as PropertyType;
  const city = str(params.city);
  if (city) filters.city = city;
  const max = Number(str(params.max));
  if (Number.isFinite(max) && max > 0) filters.maxPrice = max;
  const beds = Number(str(params.beds));
  if (Number.isFinite(beds) && beds > 0) filters.minBedrooms = beds;
  const q = str(params.q);
  if (q) filters.query = q;
  const sort = str(params.sort);
  if (sort === "price-asc" || sort === "price-desc") filters.sort = sort;

  const [properties, cities] = await Promise.all([
    getProperties(filters),
    getCities(),
  ]);

  return (
    <div className="mx-auto max-w-7xl space-y-8 px-5 pb-24 pt-28 sm:px-8 sm:pt-32">
      <div>
        <p className="label">Portfolio</p>
        <h1 className="font-display mt-2 text-4xl sm:text-6xl">Properties</h1>
        <p className="label mt-3">
          {properties.length} listing{properties.length === 1 ? "" : "s"} found
        </p>
      </div>
      <Suspense>
        <SearchFilters cities={cities} />
      </Suspense>
      <PropertyGrid properties={properties} />
    </div>
  );
}
