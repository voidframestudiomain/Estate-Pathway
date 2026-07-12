export type ListingType = "sale" | "rent";

export type PropertyType =
  | "apartment"
  | "house"
  | "villa"
  | "penthouse"
  | "plot"
  | "commercial";

export interface Property {
  id: string;
  slug: string;
  title: string;
  description: string;
  listingType: ListingType;
  propertyType: PropertyType;
  price: number; // sale price, or monthly rent for listingType "rent"
  city: string;
  locality: string;
  address: string;
  bedrooms: number;
  bathrooms: number;
  areaSqft: number;
  yearBuilt?: number;
  amenities: string[];
  images: string[]; // first image = cover
  featured: boolean;
  agentId: string;
  coordinates?: { lat: number; lng: number };
  createdAt: string; // ISO date
}

export interface Agent {
  id: string;
  slug: string;
  name: string;
  title: string;
  phone: string;
  email: string;
  photo: string;
  bio: string;
  languages: string[];
  listingsClosed: number;
}

export interface PropertyFilters {
  listingType?: ListingType;
  propertyType?: PropertyType;
  city?: string;
  minPrice?: number;
  maxPrice?: number;
  minBedrooms?: number;
  query?: string; // free-text search over title/locality/city
  sort?: "newest" | "price-asc" | "price-desc";
}

export interface Inquiry {
  propertySlug?: string;
  name: string;
  email: string;
  phone: string;
  message: string;
}
