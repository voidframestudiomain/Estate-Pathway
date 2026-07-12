import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { getAgentBySlug, getPropertiesByAgent } from "@/lib/realestate/data";
import PropertyGrid from "@/components/PropertyGrid";
import InquiryForm from "@/components/InquiryForm";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const agent = await getAgentBySlug(slug);
  if (!agent) return { title: "Agent" };
  return { title: agent.name, description: agent.bio.slice(0, 160) };
}

export default async function AgentPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const agent = await getAgentBySlug(slug);
  if (!agent) notFound();

  const listings = await getPropertiesByAgent(agent.id);

  return (
    <div className="mx-auto max-w-7xl space-y-14 px-5 pb-24 pt-28 sm:px-8 sm:pt-32">
      <div className="grid gap-8 md:grid-cols-3">
        <div className="md:col-span-2">
          <div className="flex items-center gap-6">
            <div className="relative h-28 w-28 shrink-0 overflow-hidden rounded-full bg-neutral-100">
              <Image
                src={agent.photo}
                alt={agent.name}
                fill
                sizes="112px"
                className="object-cover"
              />
            </div>
            <div>
              <h1 className="font-display text-3xl sm:text-5xl">{agent.name}</h1>
              <p className="label mt-2">{agent.title}</p>
              <p className="mt-2 text-sm">
                {agent.phone} · {agent.email}
              </p>
            </div>
          </div>
          <p className="mt-6 leading-relaxed text-neutral-700">{agent.bio}</p>
          <dl className="mt-6 flex gap-8 text-sm">
            <div>
              <dt className="text-neutral-400">Listings closed</dt>
              <dd className="text-xl font-bold">{agent.listingsClosed}</dd>
            </div>
            <div>
              <dt className="text-neutral-400">Languages</dt>
              <dd className="font-medium">{agent.languages.join(", ")}</dd>
            </div>
          </dl>
        </div>
        <InquiryForm heading={`Contact ${agent.name.split(" ")[0]}`} />
      </div>

      {listings.length > 0 && (
        <PropertyGrid properties={listings} title={`${agent.name}'s listings`} />
      )}
    </div>
  );
}
