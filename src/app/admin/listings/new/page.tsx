import { AdminListingForm } from "@/components/AdminListingForm";
import { requireAdminPage } from "@/lib/admin";

export default async function NewListingPage() {
  await requireAdminPage();

  return (
    <main className="mx-auto w-full max-w-xl px-4 py-10">
      <h1 className="mb-6 text-2xl font-semibold">Add a listing</h1>
      <AdminListingForm />
    </main>
  );
}
