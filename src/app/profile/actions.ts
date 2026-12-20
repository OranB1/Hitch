"use server";

import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

export type DeleteAccountState = { error?: string };

export async function deleteAccount(): Promise<DeleteAccountState> {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return { error: "You're not signed in." };

  // Storage objects can't be deleted from SQL, so the CV goes first, from here.
  const { data: files } = await supabase.storage.from("cvs").list(user.id);
  if (files?.length) {
    const { error } = await supabase.storage.from("cvs").remove(files.map((f) => `${user.id}/${f.name}`));
    if (error) {
      return { error: "We couldn't delete your CV, so nothing has been deleted yet. Please try again." };
    }
  }

  const { error } = await supabase.rpc("delete_my_account");
  if (error) {
    return { error: "Something went wrong deleting your account. Please try again, or ask us through the contact page." };
  }

  // The auth user no longer exists; this just clears the session cookie.
  await supabase.auth.signOut();
  redirect("/account-deleted");
}
