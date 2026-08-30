import Link from "next/link";
import { getEvents } from "@/lib/actions/events";
import { getCategories } from "@/lib/actions/categories";
import { dateKey } from "@/lib/calendar";
import CalendarView from "./CalendarView";

function formatDate(dateStr: string) {
  return new Date(dateStr + "T00:00:00").toLocaleDateString("lt-LT", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export default async function CalendarPage() {
  const [events, categories] = await Promise.all([getEvents(), getCategories()]);

  const todayKey = dateKey(new Date());
  const upcoming = events.filter((e) => e.date >= todayKey);
  const past = events.filter((e) => e.date < todayKey).sort((a, b) => (a.date < b.date ? 1 : -1));

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-xl font-bold text-neutral-900">Kalendorius</h1>
        <p className="mt-1 text-sm text-neutral-500">
          Spustelėkite dieną kalendoriuje, kad pridėtumėte įvykį, arba jau esamą įvykį, kad žymėtumėte lankomumą.
        </p>
      </div>

      <CalendarView events={events} categories={categories} />

      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <h2 className="mb-2 text-sm font-semibold text-neutral-700">Artimiausi įvykiai</h2>
          {upcoming.length === 0 ? (
            <p className="text-sm text-neutral-500">Artimiausių įvykių nėra.</p>
          ) : (
            <ul className="divide-y divide-neutral-100 rounded-lg border border-neutral-200">
              {upcoming.map((event) => (
                <li key={event.id}>
                  <Link href={`/ivykiai/${event.id}`} className="block px-4 py-2.5 hover:bg-red-50">
                    <span className="font-medium text-neutral-900">{event.name}</span>
                    <span className="block text-xs text-neutral-500">
                      {formatDate(event.date)} · {event.category?.name ?? "Be kategorijos"}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div>
          <h2 className="mb-2 text-sm font-semibold text-neutral-700">Praėję įvykiai</h2>
          {past.length === 0 ? (
            <p className="text-sm text-neutral-500">Praėjusių įvykių dar nėra.</p>
          ) : (
            <ul className="divide-y divide-neutral-100 rounded-lg border border-neutral-200">
              {past.map((event) => (
                <li key={event.id}>
                  <Link href={`/ivykiai/${event.id}`} className="block px-4 py-2.5 hover:bg-red-50">
                    <span className="font-medium text-neutral-900">{event.name}</span>
                    <span className="block text-xs text-neutral-500">
                      {formatDate(event.date)} · {event.category?.name ?? "Be kategorijos"}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}
