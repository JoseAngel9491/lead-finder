// lib/scraper.ts
// This file searches businesses on Google Maps

export type Lead = {
  name: string;
  address: string;
  phone: string;
  rating: number;
  reviews: number;
  website: string | null;
  instagram: string | null;
};

export async function searchLeads(
  query: string,
  location: string
): Promise<Lead[]> {
  const apiKey = process.env.GOOGLE_PLACES_KEY;

  if (!apiKey) {
    throw new Error("Missing GOOGLE_PLACES_KEY in .env");
  }

  // 1. Search businesses
  const searchUrl = `https://maps.googleapis.com/maps/api/place/textsearch/json?query=${encodeURIComponent(
    query + " in " + location
  )}&key=${apiKey}`;

  const res = await fetch(searchUrl);
  const data = await res.json();

  if (!data.results) {
    return [];
  }

  // 2. Convert to our Lead format
  const leads: Lead[] = data.results.map((place: any) => ({
    name: place.name || "No name",
    address: place.formatted_address || "",
    phone: place.formatted_phone_number || "",
    rating: place.rating || 0,
    reviews: place.user_ratings_total || 0,
    website: place.website || null,
    instagram: null,
  }));

  // 3. Filter: only businesses WITHOUT website OR with less than 100 reviews
  // This is our gold filter - these businesses need help
  const filtered = leads.filter((lead) => {
    const hasNoWebsite = !lead.website;
    const hasFewReviews = lead.reviews < 100;
    return hasNoWebsite || hasFewReviews;
  });

  return filtered;
}