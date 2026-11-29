import { notFound } from "next/navigation";

import { AdminListingForm } from "@/components/AdminListingForm";
import { requireAdminPage } from "@/lib/admin";
import type { Listing } from "@/types/listing";

export default async function EditListingPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const supabase = await requireAdminPage();

  const { data, error } = await supabase.from("listings").select("*").eq("id", id).maybeSingle();
  if (error) throw new Error(`Could not load listing: ${error.message}`);
  if (!data) notFound();
  const listing = { ...(data as Listing), price: Number(data.price) };

  return (
    <main className="mx-auto w-full max-w-xl px-4 py-10">
      <h1 className="mb-6 text-2xl font-semibold">Edit listing</h1>
      <AdminListingForm listing={listing} />
    </main>
  );
}
