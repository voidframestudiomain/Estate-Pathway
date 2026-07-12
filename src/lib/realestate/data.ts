/**
 * Data layer — the ONLY module the frontend queries for listings/agents.
 *
 * Currently backed by the JSON seed files in `src/data/`. To connect a real
 * source (your own API, a CMS, a database), reimplement these functions and
 * nothing else in the app changes — the function signatures are the contract.
 */

import propertiesJson from "@/data/properties.json";
import agentsJson from "@/data/agents.json";
import {
  Property,
  Agent,
  PropertyFilters,
} from "@/types/realestate";

const properties = propertiesJson as Property[];
const agents = agentsJson as Agent[];

export async function getProperties(
  filters: PropertyFilters = {}
): Promise<Property[]> {
  let result = [...properties];

  if (filters.listingType) {
    result = result.filter((p) => p.listingType === filters.listingType);
  }
  if (filters.propertyType) {
    result = result.filter((p) => p.propertyType === filters.propertyType);
  }
  if (filters.city) {
    result = result.filter(
      (p) => p.city.toLowerCase() === filters.city!.toLowerCase()
    );
  }
  if (filters.minPrice !== undefined) {
    result = result.filter((p) => p.price >= filters.minPrice!);
  }
  if (filters.maxPrice !== undefined) {
    result = result.filter((p) => p.price <= filters.maxPrice!);
  }
  if (filters.minBedrooms !== undefined) {
    result = result.filter((p) => p.bedrooms >= filters.minBedrooms!);
  }
  if (filters.query) {
    const q = filters.query.toLowerCase();
    result = result.filter(
      (p) =>
        p.title.toLowerCase().includes(q) ||
        p.locality.toLowerCase().includes(q) ||
        p.city.toLowerCase().includes(q)
    );
  }

  switch (filters.sort) {
    case "price-asc":
      result.sort((a, b) => a.price - b.price);
      break;
    case "price-desc":
      result.sort((a, b) => b.price - a.price);
      break;
    default:
      result.sort(
        (a, b) =>
          new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
      );
  }

  return result;
}

export async function getPropertyBySlug(slug: string): Promise<Property | null> {
  return properties.find((p) => p.slug === slug) ?? null;
}

export async function getFeaturedProperties(limit = 6): Promise<Property[]> {
  return properties.filter((p) => p.featured).slice(0, limit);
}

export async function getSimilarProperties(
  property: Property,
  limit = 3
): Promise<Property[]> {
  return properties
    .filter(
      (p) =>
        p.id !== property.id &&
        (p.city === property.city || p.propertyType === property.propertyType)
    )
    .slice(0, limit);
}

export async function getCities(): Promise<string[]> {
  return [...new Set(properties.map((p) => p.city))].sort();
}

export async function getAgents(): Promise<Agent[]> {
  return agents;
}

export async function getAgentBySlug(slug: string): Promise<Agent | null> {
  return agents.find((a) => a.slug === slug) ?? null;
}

export async function getPropertiesByAgent(agentId: string): Promise<Property[]> {
  return properties.filter((p) => p.agentId === agentId);
}
