import { notFound } from "next/navigation";

import { createClient } from "@/lib/supabase/server";

type SupabaseClient = Awaited<ReturnType<typeof createClient>>;

// Whether the logged-in user is an admin. false when logged out.
export async function isAdmin(supabase: SupabaseClient): Promise<boolean> {
  const { data } = await supabase.auth.getClaims();
  const userId = data?.claims?.sub;
  if (!userId) return false;

  // Users can read their own profile (see the profile-on-signup migration).
  const { data: profile } = await supabase
    .from("profiles")
    .select("role")
    .eq("id", userId)
    .maybeSingle();
  return profile?.role === "admin";
}

// For admin pages: anyone who isn't an admin gets a plain 404, so the admin area doesn't
// even reveal that it exists. Returns a Supabase client to keep using.
export async function requireAdminPage(): Promise<SupabaseClient> {
  const supabase = await createClient();
  if (!(await isAdmin(supabase))) notFound();
  return supabase;
}
