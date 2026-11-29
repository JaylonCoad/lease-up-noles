import Link from "next/link";

import { deleteListing } from "@/app/admin/actions";
import { ConfirmSubmitButton } from "@/components/ConfirmSubmitButton";
import { requireAdminPage } from "@/lib/admin";
import type { Listing } from "@/types/listing";

// Admin home: every listing, with add, edit, and delete (#26).
export default async function AdminPage() {
  const supabase = await requireAdminPage();
  const { data, error } = await supabase.from("listings").select("*").order("name");
  if (error) throw new Error(`Could not load listings: ${error.message}`);
  const listings = (data ?? []) as Listing[];

  return (
    <main className="mx-auto w-full max-w-5xl px-4 py-10">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <h1 className="text-2xl font-semibold">Admin: listings</h1>
        <div className="flex items-center gap-4 text-sm">
          <Link href="/admin/reviews" className="underline">
            Moderate reviews
          </Link>
          <Link
            href="/admin/listings/new"
            className="rounded-md bg-zinc-900 px-4 py-2 font-medium text-white dark:bg-zinc-50 dark:text-zinc-900"
          >
            Add listing
          </Link>
        </div>
      </div>

      {listings.length === 0 ? (
        <p className="text-zinc-600 dark:text-zinc-400">No listings yet.</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-zinc-200 dark:border-zinc-800">
              <tr>
                <th className="py-2 pr-4 font-medium">Name</th>
                <th className="py-2 pr-4 font-medium">Address</th>
                <th className="py-2 pr-4 font-medium">Rent</th>
                <th className="py-2 pr-4 font-medium">Beds</th>
                <th className="py-2 pr-4 font-medium">Miles</th>
                <th className="py-2 font-medium">
                  <span className="sr-only">Actions</span>
                </th>
              </tr>
            </thead>
            <tbody>
              {listings.map((listing) => (
                <tr key={listing.id} className="border-b border-zinc-100 dark:border-zinc-900">
                  <td className="py-2 pr-4">
                    <Link href={`/listings/${listing.id}`} className="underline">
                      {listing.name}
                    </Link>
                  </td>
                  <td className="py-2 pr-4">{listing.address}</td>
                  <td className="py-2 pr-4">${Number(listing.price).toLocaleString()}</td>
                  <td className="py-2 pr-4">
                    {listing.bedrooms === 0 ? "Studio" : listing.bedrooms}
                  </td>
                  <td className="py-2 pr-4">
                    {listing.distance_miles == null
                      ? "–"
                      : Number(listing.distance_miles).toFixed(1)}
                  </td>
                  <td className="py-2">
                    <div className="flex items-center gap-3">
                      <Link href={`/admin/listings/${listing.id}/edit`} className="underline">
                        Edit
                      </Link>
                      <form action={deleteListing.bind(null, listing.id)}>
                        <ConfirmSubmitButton
                          message={`Delete "${listing.name}"? Its reviews will be deleted too. This can't be undone.`}
                        >
                          Delete
                        </ConfirmSubmitButton>
                      </form>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </main>
  );
}
