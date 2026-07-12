import { Property } from "@/types/realestate";
import PropertyCard from "./PropertyCard";

export default function PropertyGrid({
  properties,
  title,
}: {
  properties: Property[];
  title?: string;
}) {
  if (properties.length === 0) {
    return (
      <p className="py-10 text-center text-neutral-500">
        No properties match your filters.
      </p>
    );
  }

  return (
    <section className="space-y-6">
      {title && <h2 className="font-display text-3xl sm:text-4xl">{title}</h2>}
      <div className="grid grid-cols-1 gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
        {properties.map((property) => (
          <PropertyCard key={property.id} property={property} />
        ))}
      </div>
    </section>
  );
}
