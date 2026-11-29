import Link from "next/link";

import { deleteReview } from "@/app/admin/actions";
import { ConfirmSubmitButton } from "@/components/ConfirmSubmitButton";
import { requireAdminPage } from "@/lib/admin";
import type { Review } from "@/types/review";

type ReviewRow = Review & { listings: { name: string } | null };

// Review moderation (#27): every review, newest first, with a delete button.
export default async function AdminReviewsPage() {
  const supabase = await requireAdminPage();

  const { data, error } = await supabase
    .from("reviews")
    .select("*, listings(name)")
    .order("created_at", { ascending: false });
  if (error) throw new Error(`Could not load reviews: ${error.message}`);
  const reviews = (data ?? []) as ReviewRow[];

  // Reviewer names come from the same function the listing page uses.
  const userIds = [...new Set(reviews.map((review) => review.user_id))];
  const names = new Map<string, string | null>();
  if (userIds.length > 0) {
    const { data: nameRows, error: nameError } = await supabase.rpc("get_reviewer_names", {
      user_ids: userIds,
    });
    if (nameError) console.error(`Could not load reviewer names: ${nameError.message}`);
    for (const row of (nameRows ?? []) as { id: string; display_name: string | null }[]) {
      names.set(row.id, row.display_name);
    }
  }

  return (
    <main className="mx-auto w-full max-w-3xl px-4 py-10">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <h1 className="text-2xl font-semibold">Admin: reviews</h1>
        <Link href="/admin" className="text-sm underline">
          Back to listings
        </Link>
      </div>

      {reviews.length === 0 ? (
        <p className="text-zinc-600 dark:text-zinc-400">No reviews yet.</p>
      ) : (
        <ul className="flex flex-col gap-4">
          {reviews.map((review) => (
            <li
              key={review.id}
              className="rounded-md border border-zinc-200 p-4 dark:border-zinc-800"
            >
              <div className="mb-2 flex flex-wrap items-baseline justify-between gap-2 text-sm">
                <Link href={`/listings/${review.listing_id}`} className="font-medium underline">
                  {review.listings?.name ?? "Unknown listing"}
                </Link>
                <span className="text-zinc-600 dark:text-zinc-400">
                  {"★".repeat(review.rating)}
                  {"☆".repeat(5 - review.rating)} by {names.get(review.user_id) || "Anonymous"} on{" "}
                  {new Date(review.created_at).toLocaleDateString("en-US")}
                </span>
              </div>
              <p className="mb-3 text-sm whitespace-pre-wrap">{review.comment}</p>
              <form action={deleteReview.bind(null, review.id, review.listing_id)}>
                <ConfirmSubmitButton message="Delete this review? This can't be undone.">
                  Delete review
                </ConfirmSubmitButton>
              </form>
            </li>
          ))}
        </ul>
      )}
    </main>
  );
}
