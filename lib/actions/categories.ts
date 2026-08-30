"use server";

import { revalidatePath } from "next/cache";
import { getSupabaseServerClient } from "@/lib/supabase/server";
import type { Category } from "@/lib/types";

export async function getCategories(): Promise<Category[]> {
  const supabase = getSupabaseServerClient();
  const { data, error } = await supabase.from("categories").select("*").order("name");
  if (error) throw new Error(error.message);
  return data as Category[];
}

export type CategoryFormState = { error: string | null };

export async function addCategoryAction(
  _prevState: CategoryFormState,
  formData: FormData
): Promise<CategoryFormState> {
  const name = String(formData.get("name") ?? "").trim();
  if (!name) return { error: "Įveskite kategorijos pavadinimą." };

  const supabase = getSupabaseServerClient();
  const { error } = await supabase.from("categories").insert({ name });
  if (error) {
    if (error.code === "23505") return { error: "Tokia kategorija jau egzistuoja." };
    return { error: error.message };
  }

  revalidatePath("/kategorijos");
  return { error: null };
}

export async function updateCategoryAction(
  _prevState: CategoryFormState,
  formData: FormData
): Promise<CategoryFormState> {
  const id = String(formData.get("id") ?? "");
  const name = String(formData.get("name") ?? "").trim();
  if (!name) return { error: "Įveskite kategorijos pavadinimą." };

  const supabase = getSupabaseServerClient();
  const { error } = await supabase.from("categories").update({ name }).eq("id", id);
  if (error) {
    if (error.code === "23505") return { error: "Tokia kategorija jau egzistuoja." };
    return { error: error.message };
  }

  revalidatePath("/kategorijos");
  return { error: null };
}

export type DeleteCategoryResult = { error: string | null };

export async function deleteCategoryAction(id: string): Promise<DeleteCategoryResult> {
  const supabase = getSupabaseServerClient();
  const { error } = await supabase.from("categories").delete().eq("id", id);
  if (error) {
    if (error.code === "23503") {
      return {
        error:
          "Šios kategorijos negalima ištrinti, nes ji naudojama bent viename įvykyje. Pirmiausia pakeiskite arba ištrinkite tuos įvykius.",
      };
    }
    return { error: error.message };
  }
  revalidatePath("/kategorijos");
  return { error: null };
}
