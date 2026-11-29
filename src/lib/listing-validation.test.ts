import { describe, expect, it } from "vitest";

import { MAX_BEDROOMS, MAX_NAME_LENGTH, parseAmenities, parseListing } from "./listing-validation";

const valid = {
  name: "  College Town Lofts ",
  address: " 600 W Madison St, Tallahassee, FL ",
  price: "925",
  bedrooms: "2",
  amenities: "Pool, Gym",
  lat: "30.4381",
  lng: "-84.2913",
};

describe("parseListing", () => {
  it("accepts a valid listing and cleans it up", () => {
    expect(parseListing(valid)).toEqual({
      ok: true,
      listing: {
        name: "College Town Lofts",
        address: "600 W Madison St, Tallahassee, FL",
        price: 925,
        bedrooms: 2,
        amenities: ["Pool", "Gym"],
        lat: 30.4381,
        lng: -84.2913,
      },
    });
  });

  it("accepts a studio (0 bedrooms), cents in the rent, and no amenities", () => {
    const result = parseListing({ ...valid, bedrooms: "0", price: "899.50", amenities: "" });
    expect(result).toMatchObject({
      ok: true,
      listing: { bedrooms: 0, price: 899.5, amenities: [] },
    });
  });

  it.each([
    ["name", null],
    ["name", "   "],
    ["name", "x".repeat(MAX_NAME_LENGTH + 1)],
    ["address", ""],
    ["price", ""],
    ["price", "-1"],
    ["price", "abc"],
    ["price", "99999"],
    ["price", "900.555"],
    ["bedrooms", ""],
    ["bedrooms", "1.5"],
    ["bedrooms", "-1"],
    ["bedrooms", String(MAX_BEDROOMS + 1)],
    ["lat", ""],
    ["lng", "abc"],
  ])("rejects %s = %j", (field, value) => {
    expect(parseListing({ ...valid, [field]: value }).ok).toBe(false);
  });

  it("rejects swapped latitude and longitude with a hint", () => {
    const result = parseListing({ ...valid, lat: "-84.2913", lng: "30.4381" });
    expect(result.ok).toBe(false);
    if (!result.ok) expect(result.error).toMatch(/swapped/);
  });

  it("rejects coordinates outside the Tallahassee area", () => {
    // Gainesville
    expect(parseListing({ ...valid, lat: "29.6516", lng: "-82.3248" }).ok).toBe(false);
  });
});

describe("parseAmenities", () => {
  it("trims, drops blanks, and removes duplicates ignoring case", () => {
    expect(parseAmenities(" Pool, Gym, , pool,Parking ")).toEqual(["Pool", "Gym", "Parking"]);
  });

  it("returns an empty list for missing or blank input", () => {
    expect(parseAmenities(null)).toEqual([]);
    expect(parseAmenities("  ,  ")).toEqual([]);
  });
});
