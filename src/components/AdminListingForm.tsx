"use client";

import Link from "next/link";
import { useActionState } from "react";

import { createListing, updateListing } from "@/app/admin/actions";
import {
  MAX_ADDRESS_LENGTH,
  MAX_BEDROOMS,
  MAX_NAME_LENGTH,
  MAX_PRICE,
} from "@/lib/listing-validation";
import type { Listing } from "@/types/listing";

const inputClass =
  "w-full rounded-md border border-zinc-300 px-3 py-2 text-zinc-900 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-50";
const labelClass = "flex flex-col gap-1 text-sm";

// Add form when no listing is given, edit form when one is.
export function AdminListingForm({ listing }: { listing?: Listing }) {
  const isEdit = listing !== undefined;
  const [state, formAction, pending] = useActionState(
    isEdit ? updateListing : createListing,
    undefined,
  );

  return (
    <form action={formAction} className="flex flex-col gap-4">
      {isEdit && <input type="hidden" name="id" value={listing.id} />}

      <label className={labelClass}>
        Name
        <input
          name="name"
          required
          maxLength={MAX_NAME_LENGTH}
          defaultValue={listing?.name}
          className={inputClass}
        />
      </label>

      <label className={labelClass}>
        Address
        <input
          name="address"
          required
          maxLength={MAX_ADDRESS_LENGTH}
          defaultValue={listing?.address}
          className={inputClass}
        />
      </label>

      <div className="grid grid-cols-2 gap-4">
        <label className={labelClass}>
          Monthly rent per person ($)
          <input
            name="price"
            type="number"
            required
            min={0}
            max={MAX_PRICE}
            step="0.01"
            defaultValue={listing?.price}
            className={inputClass}
          />
        </label>
        <label className={labelClass}>
          Bedrooms (0 = studio)
          <input
            name="bedrooms"
            type="number"
            required
            min={0}
            max={MAX_BEDROOMS}
            step={1}
            defaultValue={listing?.bedrooms}
            className={inputClass}
          />
        </label>
      </div>

      <label className={labelClass}>
        Amenities (comma-separated)
        <input
          name="amenities"
          placeholder="Pool, Gym, In-unit laundry"
          defaultValue={listing?.amenities.join(", ")}
          className={inputClass}
        />
      </label>

      <div className="grid grid-cols-2 gap-4">
        <label className={labelClass}>
          Latitude
          <input
            name="lat"
            type="number"
            required
            step="any"
            defaultValue={listing?.lat}
            className={inputClass}
          />
        </label>
        <label className={labelClass}>
          Longitude
          <input
            name="lng"
            type="number"
            required
            step="any"
            defaultValue={listing?.lng}
            className={inputClass}
          />
        </label>
      </div>
      <p className="text-xs text-zinc-600 dark:text-zinc-400">
        To find coordinates, right-click the building in Google Maps; the numbers at the top of the
        menu are latitude, longitude. Distance to campus is calculated automatically.
      </p>

      {state?.error && (
        <p role="alert" className="text-sm text-red-600 dark:text-red-400">
          {state.error}
        </p>
      )}

      <div className="flex items-center gap-4">
        <button
          type="submit"
          disabled={pending}
          className="rounded-md bg-zinc-900 px-4 py-2 font-medium text-white disabled:opacity-50 dark:bg-zinc-50 dark:text-zinc-900"
        >
          {pending ? "Saving..." : isEdit ? "Save changes" : "Add listing"}
        </button>
        <Link href="/admin" className="text-sm underline">
          Cancel
        </Link>
      </div>
    </form>
  );
}
