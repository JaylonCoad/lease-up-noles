"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

import { isAdmin } from "@/lib/admin";
import { parseListing } from "@/lib/listing-validation";
import { createClient } from "@/lib/supabase/server";

// What the listing form shows after a failed submit.
export type ListingFormState = { error?: string } | undefined;

const NOT_ADMIN = "Only admins can do that.";

// Server actions can be called directly, not just from our pages, so every action checks the
// admin role itself. The database policies check it again.
async function adminClient() {
  const supabase = await createClient();
  return (await isAdmin(supabase)) ? supabase : null;
}

function readListing(formData: FormData) {
  return parseListing({
    name: formData.get("name"),
    address: formData.get("address"),
    price: formData.get("price"),
    bedrooms: formData.get("bedrooms"),
    amenities: formData.get("amenities"),
    lat: formData.get("lat"),
    lng: formData.get("lng"),
  });
}

// The browse page, detail pages, and admin list all show listings.
function refreshListingPages(listingId?: string) {
  revalidatePath("/");
  revalidatePath("/admin");
  if (listingId) revalidatePath(`/listings/${listingId}`);
}

export async function createListing(
  _state: ListingFormState,
  formData: FormData,
): Promise<ListingFormState> {
  const supabase = await adminClient();
  if (!supabase) return { error: NOT_ADMIN };

  const parsed = readListing(formData);
  if (!parsed.ok) return { error: parsed.error };

  // distance_miles is filled in by the database trigger from lat/lng.
  const { error } = await supabase.from("listings").insert(parsed.listing);
  if (error) {
    console.error(`Could not add listing: ${error.message}`);
    return { error: "Could not add the listing. Please try again." };
  }

  refreshListingPages();
  redirect("/admin");
}

export async function updateListing(
  _state: ListingFormState,
  formData: FormData,
): Promise<ListingFormState> {
  const supabase = await adminClient();
  if (!supabase) return { error: NOT_ADMIN };

  const id = String(formData.get("id") ?? "");
  const parsed = readListing(formData);
  if (!parsed.ok) return { error: parsed.error };

  // select() returns the updated row, so we can tell "saved" apart from "nothing matched".
  const { data, error } = await supabase
    .from("listings")
    .update(parsed.listing)
    .eq("id", id)
    .select("id");
  if (error) {
    console.error(`Could not update listing: ${error.message}`);
    return { error: "Could not save the listing. Please try again." };
  }
  if (!data || data.length === 0) return { error: "That listing no longer exists." };

  refreshListingPages(id);
  redirect("/admin");
}

export async function deleteListing(listingId: string) {
  const supabase = await adminClient();
  if (!supabase) return;

  // Its reviews are removed with it (reviews.listing_id is on delete cascade).
  const { error } = await supabase.from("listings").delete().eq("id", listingId);
  if (error) console.error(`Could not delete listing: ${error.message}`);

  refreshListingPages(listingId);
}

export async function deleteReview(reviewId: string, listingId: string) {
  const supabase = await adminClient();
  if (!supabase) return;

  const { error } = await supabase.from("reviews").delete().eq("id", reviewId);
  if (error) console.error(`Could not delete review: ${error.message}`);

  // Average ratings on the browse page change too.
  revalidatePath("/admin/reviews");
  revalidatePath(`/listings/${listingId}`);
  revalidatePath("/");
}
