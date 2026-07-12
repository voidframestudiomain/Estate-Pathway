import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  getPropertyBySlug,
  getSimilarProperties,
  getAgentBySlug,
  getAgents,
} from "@/lib/realestate/data";
import { formatPrice, formatArea } from "@/lib/realestate/format";
import Gallery from "@/components/Gallery";
import MortgageCalculator from "@/components/MortgageCalculator";
import InquiryForm from "@/components/InquiryForm";
import PropertyGrid from "@/components/PropertyGrid";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const property = await getPropertyBySlug(slug);
  if (!property) return { title: "Property" };
  return {
    title: `${property.title} — ${property.locality}, ${property.city}`,
    description: property.description.slice(0, 160),
    openGraph: {
      title: property.title,
      description: property.description.slice(0, 160),
      images: property.images[0] ? [{ url: property.images[0] }] : undefined,
    },
  };
}

export default async function PropertyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const property = await getPropertyBySlug(slug);
  if (!property) notFound();

  const agents = await getAgents();
  const agent =
    agents.find((a) => a.id === property.agentId) ??
    (await getAgentBySlug(property.agentId));
  const similar = await getSimilarProperties(property, 3);
  const isRent = property.listingType === "rent";

  const facts: Array<[string, string]> = [
    ["Type", property.propertyType],
    ["Area", formatArea(property.areaSqft)],
    ...(property.bedrooms > 0
      ? ([["Bedrooms", String(property.bedrooms)]] as Array<[string, string]>)
      : []),
    ...(property.bathrooms > 0
      ? ([["Bathrooms", String(property.bathrooms)]] as Array<[string, string]>)
      : []),
    ...(property.yearBuilt
      ? ([["Year built", String(property.yearBuilt)]] as Array<[string, string]>)
      : []),
    ["City", property.city],
  ];

  return (
    <div className="mx-auto max-w-7xl space-y-16 px-5 pb-24 pt-28 sm:px-8 sm:pt-32">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "RealEstateListing",
            name: property.title,
            description: property.description,
            image: property.images[0],
            offers: {
              "@type": "Offer",
              price: property.price,
              priceCurrency: process.env.NEXT_PUBLIC_CURRENCY || "INR",
            },
            address: {
              "@type": "PostalAddress",
              addressLocality: property.city,
              streetAddress: property.address,
            },
          }),
        }}
      />

      <div className="grid gap-8 lg:grid-cols-3">
        {/* Left: gallery + details */}
        <div className="space-y-8 lg:col-span-2">
          <Gallery images={property.images} title={property.title} />

          <div>
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <p className="label">
                  For {isRent ? "rent" : "sale"} · {property.city}
                </p>
                <h1 className="font-display mt-2 text-3xl sm:text-5xl">
                  {property.title}
                </h1>
                <p className="mt-2 text-neutral-500">{property.address}</p>
              </div>
              <p className="font-display text-3xl">
                {formatPrice(property.price, isRent)}
              </p>
            </div>

            <dl className="mt-8 grid grid-cols-2 gap-6 border-y hairline py-6 sm:grid-cols-3">
              {facts.map(([label, value]) => (
                <div key={label}>
                  <dt className="label">{label}</dt>
                  <dd className="font-display mt-1 text-lg capitalize">{value}</dd>
                </div>
              ))}
            </dl>

            <p className="mt-6 leading-relaxed text-neutral-700">
              {property.description}
            </p>

            {property.amenities.length > 0 && (
              <div className="mt-6">
                <h2 className="font-display text-2xl">Amenities</h2>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {property.amenities.map((amenity) => (
                    <li
                      key={amenity}
                      className="border hairline px-3 py-1.5 text-[13px]"
                    >
                      {amenity}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          {!isRent && property.price > 0 && (
            <MortgageCalculator price={property.price} />
          )}
        </div>

        {/* Right: agent + inquiry */}
        <div className="space-y-6">
          {agent && (
            <Link
              href={`/agent/${agent.slug}`}
              className="flex items-center gap-4 border hairline bg-white p-5 transition hover:shadow-md"
            >
              <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-full bg-neutral-100">
                <Image
                  src={agent.photo}
                  alt={agent.name}
                  fill
                  sizes="64px"
                  className="object-cover"
                />
              </div>
              <div>
                <p className="font-bold">{agent.name}</p>
                <p className="text-sm text-neutral-500">{agent.title}</p>
                <p className="mt-1 text-sm">{agent.phone}</p>
              </div>
            </Link>
          )}
          <InquiryForm propertySlug={property.slug} />
        </div>
      </div>

      {similar.length > 0 && (
        <PropertyGrid properties={similar} title="Similar properties" />
      )}
    </div>
  );
}
