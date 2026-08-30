"use server";

import { revalidatePath } from "next/cache";
import { getSupabaseServerClient } from "@/lib/supabase/server";
import type { Member } from "@/lib/types";

export async function getMembers(): Promise<Member[]> {
  const supabase = getSupabaseServerClient();
  const { data, error } = await supabase.from("members").select("*").order("name");
  if (error) throw new Error(error.message);
  return data as Member[];
}

export async function getMember(id: string): Promise<Member | null> {
  const supabase = getSupabaseServerClient();
  const { data, error } = await supabase.from("members").select("*").eq("id", id).maybeSingle();
  if (error) throw new Error(error.message);
  return data as Member | null;
}

export type MemberFormState = { error: string | null };

export async function addMemberAction(
  _prevState: MemberFormState,
  formData: FormData
): Promise<MemberFormState> {
  const name = String(formData.get("name") ?? "").trim();
  if (!name) return { error: "Įveskite nario vardą." };

  const supabase = getSupabaseServerClient();
  const { error } = await supabase.from("members").insert({ name });
  if (error) return { error: error.message };

  revalidatePath("/nariai");
  return { error: null };
}

export async function updateMemberAction(
  _prevState: MemberFormState,
  formData: FormData
): Promise<MemberFormState> {
  const id = String(formData.get("id") ?? "");
  const name = String(formData.get("name") ?? "").trim();
  if (!name) return { error: "Įveskite nario vardą." };

  const supabase = getSupabaseServerClient();
  const { error } = await supabase.from("members").update({ name }).eq("id", id);
  if (error) return { error: error.message };

  revalidatePath("/nariai");
  revalidatePath(`/nariai/${id}`);
  return { error: null };
}

export async function deleteMemberAction(id: string): Promise<void> {
  const supabase = getSupabaseServerClient();
  const { error } = await supabase.from("members").delete().eq("id", id);
  if (error) throw new Error(error.message);
  revalidatePath("/nariai");
}
