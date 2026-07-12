import Image from "next/image";
import Link from "next/link";
import { Property } from "@/types/realestate";
import { formatPrice, formatArea } from "@/lib/realestate/format";

export default function PropertyCard({
  property,
  large = false,
  index,
}: {
  property: Property;
  /** Editorial hero card — wider aspect. */
  large?: boolean;
  /** Optional index number shown in the meta row. */
  index?: number;
}) {
  const cover = property.images[0];
  const isRent = property.listingType === "rent";

  return (
    <Link href={`/property/${property.slug}`} className="group block">
      <div
        className={`img-zoom relative overflow-hidden bg-neutral-200 ${
          large ? "aspect-[21/10]" : "aspect-[4/3]"
        }`}
      >
        {cover && (
          <Image
            src={cover}
            alt={property.title}
            fill
            sizes={large ? "100vw" : "(max-width: 768px) 100vw, 50vw"}
            className="object-cover"
          />
        )}
      </div>

      {/* Meta row 1: index + status / location */}
      <div className="flex items-baseline justify-between pt-4">
        <span className="index-num">
          {index !== undefined ? `0${index} — ` : ""}
          For {isRent ? "rent" : "sale"}
        </span>
        <span className="label">
          {property.locality} · {property.city}
        </span>
      </div>

      {/* Meta row 2: title */}
      <h3
        className={`font-display border-b hairline pb-4 pt-2 ${
          large ? "text-3xl sm:text-5xl" : "text-2xl sm:text-3xl"
        }`}
      >
        {property.title}
      </h3>

      {/* Meta row 3: price + specs */}
      <div className="flex flex-wrap items-baseline justify-between gap-2 pt-3">
        <span className="text-sm font-medium">
          {formatPrice(property.price, isRent)}
        </span>
        <span className="text-[13px] text-neutral-500">
          {property.bedrooms > 0 && `${property.bedrooms} bed · `}
          {property.bathrooms > 0 && `${property.bathrooms} bath · `}
          {formatArea(property.areaSqft)}
        </span>
      </div>
    </Link>
  );
}
