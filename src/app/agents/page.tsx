import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { getAgents } from "@/lib/realestate/data";

export const metadata: Metadata = {
  title: "Our Agents",
  description: "Meet the specialists behind our listings.",
};

export default async function AgentsPage() {
  const agents = await getAgents();

  return (
    <div className="mx-auto max-w-7xl space-y-10 px-5 pb-24 pt-28 sm:px-8 sm:pt-32">
      <div>
        <p className="label">The people</p>
        <h1 className="font-display mt-2 text-4xl sm:text-6xl">Our agents</h1>
      </div>
      <div className="grid grid-cols-2 gap-6 lg:grid-cols-4">
        {agents.map((agent) => (
          <Link
            key={agent.id}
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
            <p className="font-display mt-3 text-xl">{agent.name}</p>
            <p className="label mt-1">{agent.title}</p>
            <p className="label mt-2 !normal-case !tracking-normal text-neutral-400">
              {agent.listingsClosed} listings closed
            </p>
          </Link>
        ))}
      </div>
    </div>
  );
}
