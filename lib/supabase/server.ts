import { createClient } from "@supabase/supabase-js";
import type { Database } from "./database.types";

// Šis klientas naudoja "service role" raktą ir egzistuoja TIK serverio pusėje
// (server actions, page.tsx komponentuose, kurie veikia serveryje).
// Jis niekada neturi patekti į naršyklės kodą.
let cachedClient: ReturnType<typeof createClient<Database>> | null = null;

export function getSupabaseServerClient() {
  if (cachedClient) return cachedClient;

  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;

  if (!url || !key) {
    throw new Error(
      "Trūksta SUPABASE_URL arba SUPABASE_SERVICE_ROLE_KEY aplinkos kintamųjų. Patikrinkite .env.local failą."
    );
  }

  cachedClient = createClient<Database>(url, key, {
    auth: { persistSession: false },
  });

  return cachedClient;
}
