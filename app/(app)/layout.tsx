import Nav from "./Nav";

// Šios srities puslapiai visada rodo gyvus duomenis iš Supabase, todėl
// jų nereikia (ir negalima patikimai) generuoti statiškai build metu.
export const dynamic = "force-dynamic";

export default function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col bg-white">
      <Nav />
      <main className="mx-auto w-full max-w-4xl flex-1 px-4 py-6">{children}</main>
    </div>
  );
}
