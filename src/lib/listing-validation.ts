// Rules for a listing submitted from the admin form. The server action uses this as the real
// check; the database constraints and admin-only policies are the last line of defense.

// Rough box around the Tallahassee area. Coordinates outside it are almost always a typo,
// most often latitude and longitude pasted in the wrong boxes.
export const AREA_BOUNDS = { minLat: 30.2, maxLat: 30.7, minLng: -84.6, maxLng: -84.0 };
export const MAX_NAME_LENGTH = 120;
export const MAX_ADDRESS_LENGTH = 200;
export const MAX_PRICE = 10000;
export const MAX_BEDROOMS = 10;

export type ParsedListing = {
  name: string;
  address: string;
  price: number;
  bedrooms: number;
  amenities: string[];
  lat: number;
  lng: number;
};

export type ListingParseResult =
  { ok: true; listing: ParsedListing } | { ok: false; error: string };

type RawListing = {
  name: FormDataEntryValue | null;
  address: FormDataEntryValue | null;
  price: FormDataEntryValue | null;
  bedrooms: FormDataEntryValue | null;
  amenities: FormDataEntryValue | null;
  lat: FormDataEntryValue | null;
  lng: FormDataEntryValue | null;
};

function text(value: FormDataEntryValue | null): string {
  return typeof value === "string" ? value.trim() : "";
}

function number(value: FormDataEntryValue | null): number {
  const raw = text(value);
  return raw === "" ? NaN : Number(raw);
}

// Splits "Pool, Gym, , pool" into ["Pool", "Gym"]: trimmed, blanks dropped, duplicates
// (ignoring case) removed, original order kept.
export function parseAmenities(value: FormDataEntryValue | null): string[] {
  const seen = new Set<string>();
  const result: string[] = [];
  for (const item of text(value).split(",")) {
    const amenity = item.trim();
    const key = amenity.toLowerCase();
    if (amenity && !seen.has(key)) {
      seen.add(key);
      result.push(amenity);
    }
  }
  return result;
}

// Checks the raw form values. Returns the cleaned listing, or the first problem found,
// worded for the admin.
export function parseListing(raw: RawListing): ListingParseResult {
  const name = text(raw.name);
  if (name === "") return { ok: false, error: "Enter a name for the listing." };
  if (name.length > MAX_NAME_LENGTH) {
    return { ok: false, error: `Names can be at most ${MAX_NAME_LENGTH} characters.` };
  }

  const address = text(raw.address);
  if (address === "") return { ok: false, error: "Enter the address." };
  if (address.length > MAX_ADDRESS_LENGTH) {
    return { ok: false, error: `Addresses can be at most ${MAX_ADDRESS_LENGTH} characters.` };
  }

  const price = number(raw.price);
  if (!Number.isFinite(price) || price < 0 || price > MAX_PRICE) {
    return { ok: false, error: `Enter a monthly rent between $0 and $${MAX_PRICE}.` };
  }
  if (Math.round(price * 100) !== price * 100) {
    return { ok: false, error: "Rent can have at most two decimal places." };
  }

  const bedrooms = number(raw.bedrooms);
  if (!Number.isInteger(bedrooms) || bedrooms < 0 || bedrooms > MAX_BEDROOMS) {
    return {
      ok: false,
      error: `Bedrooms must be a whole number from 0 (studio) to ${MAX_BEDROOMS}.`,
    };
  }

  const lat = number(raw.lat);
  const lng = number(raw.lng);
  if (!Number.isFinite(lat) || !Number.isFinite(lng)) {
    return { ok: false, error: "Enter the latitude and longitude as numbers." };
  }
  const { minLat, maxLat, minLng, maxLng } = AREA_BOUNDS;
  if (lat < minLat || lat > maxLat || lng < minLng || lng > maxLng) {
    return {
      ok: false,
      error:
        "Those coordinates aren't in the Tallahassee area. Check that latitude (about 30.4) and longitude (about -84.3) aren't swapped.",
    };
  }

  return {
    ok: true,
    listing: { name, address, price, bedrooms, amenities: parseAmenities(raw.amenities), lat, lng },
  };
}
