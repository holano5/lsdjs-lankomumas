"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { getSupabaseServerClient } from "@/lib/supabase/server";
import type { EventWithCategory } from "@/lib/types";

export async function getEvents(): Promise<EventWithCategory[]> {
  const supabase = getSupabaseServerClient();
  const { data, error } = await supabase
    .from("events")
    .select("*, category:categories(*)")
    .order("date", { ascending: true });
  if (error) throw new Error(error.message);
  return data as unknown as EventWithCategory[];
}

export async function getEvent(id: string): Promise<EventWithCategory | null> {
  const supabase = getSupabaseServerClient();
  const { data, error } = await supabase
    .from("events")
    .select("*, category:categories(*)")
    .eq("id", id)
    .maybeSingle();
  if (error) throw new Error(error.message);
  return data as unknown as EventWithCategory | null;
}

export type EventFormState = { error: string | null };

export async function addEventAction(
  _prevState: EventFormState,
  formData: FormData
): Promise<EventFormState> {
  const name = String(formData.get("name") ?? "").trim();
  const date = String(formData.get("date") ?? "");
  const categoryId = String(formData.get("category_id") ?? "");

  if (!name) return { error: "Įveskite įvykio pavadinimą." };
  if (!date) return { error: "Pasirinkite datą." };
  if (!categoryId) return { error: "Pasirinkite kategoriją." };

  const supabase = getSupabaseServerClient();
  const { error } = await supabase
    .from("events")
    .insert({ name, date, category_id: categoryId });
  if (error) return { error: error.message };

  revalidatePath("/kalendorius");
  return { error: null };
}

export async function updateEventAction(
  _prevState: EventFormState,
  formData: FormData
): Promise<EventFormState> {
  const id = String(formData.get("id") ?? "");
  const name = String(formData.get("name") ?? "").trim();
  const date = String(formData.get("date") ?? "");
  const categoryId = String(formData.get("category_id") ?? "");

  if (!name) return { error: "Įveskite įvykio pavadinimą." };
  if (!date) return { error: "Pasirinkite datą." };
  if (!categoryId) return { error: "Pasirinkite kategoriją." };

  const supabase = getSupabaseServerClient();
  const { error } = await supabase
    .from("events")
    .update({ name, date, category_id: categoryId })
    .eq("id", id);
  if (error) return { error: error.message };

  revalidatePath("/kalendorius");
  revalidatePath(`/ivykiai/${id}`);
  return { error: null };
}

export async function deleteEventAction(id: string): Promise<void> {
  const supabase = getSupabaseServerClient();
  const { error } = await supabase.from("events").delete().eq("id", id);
  if (error) throw new Error(error.message);
  revalidatePath("/kalendorius");
  redirect("/kalendorius");
}
