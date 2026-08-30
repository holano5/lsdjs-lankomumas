"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { dateKey, getMonthGridDays, isSameDay, monthLabel, WEEKDAY_LABELS } from "@/lib/calendar";
import type { Category, EventWithCategory } from "@/lib/types";
import AddEventForm from "./AddEventForm";

export default function CalendarView({
  events,
  categories,
}: {
  events: EventWithCategory[];
  categories: Category[];
}) {
  const today = useMemo(() => new Date(), []);
  const [cursor, setCursor] = useState(() => new Date(today.getFullYear(), today.getMonth(), 1));
  const [selectedDate, setSelectedDate] = useState<string | null>(null);

  const eventsByDate = useMemo(() => {
    const map = new Map<string, EventWithCategory[]>();
    for (const event of events) {
      const list = map.get(event.date) ?? [];
      list.push(event);
      map.set(event.date, list);
    }
    return map;
  }, [events]);

  const days = useMemo(() => getMonthGridDays(cursor.getFullYear(), cursor.getMonth()), [cursor]);

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <button
          type="button"
          onClick={() => setCursor(new Date(cursor.getFullYear(), cursor.getMonth() - 1, 1))}
          className="rounded-md px-3 py-1.5 text-sm text-neutral-600 hover:bg-red-50 hover:text-red-600"
        >
          ← Ankstesnis
        </button>
        <h2 className="text-base font-semibold text-neutral-900">{monthLabel(cursor.getFullYear(), cursor.getMonth())}</h2>
        <button
          type="button"
          onClick={() => setCursor(new Date(cursor.getFullYear(), cursor.getMonth() + 1, 1))}
          className="rounded-md px-3 py-1.5 text-sm text-neutral-600 hover:bg-red-50 hover:text-red-600"
        >
          Kitas →
        </button>
      </div>

      <div className="grid grid-cols-7 gap-px overflow-hidden rounded-lg border border-neutral-200 bg-neutral-200 text-xs">
        {WEEKDAY_LABELS.map((label) => (
          <div key={label} className="bg-neutral-50 px-2 py-1.5 text-center font-medium text-neutral-500">
            {label}
          </div>
        ))}
        {days.map((day) => {
          const key = dateKey(day);
          const inMonth = day.getMonth() === cursor.getMonth();
          const dayEvents = eventsByDate.get(key) ?? [];
          const isToday = isSameDay(day, today);

          return (
            <button
              key={key}
              type="button"
              onClick={() => setSelectedDate(key)}
              className={`flex min-h-[72px] flex-col items-start gap-1 bg-white p-1.5 text-left align-top transition hover:bg-red-50 ${
                inMonth ? "" : "text-neutral-300"
              }`}
            >
              <span
                className={`text-[11px] ${
                  isToday ? "flex h-5 w-5 items-center justify-center rounded-full bg-red-600 font-semibold text-white" : ""
                }`}
              >
                {day.getDate()}
              </span>
              <div className="flex w-full flex-col gap-0.5">
                {dayEvents.slice(0, 3).map((event) => (
                  <Link
                    key={event.id}
                    href={`/ivykiai/${event.id}`}
                    onClick={(e) => e.stopPropagation()}
                    className="truncate rounded bg-red-600 px-1 py-0.5 text-[10px] font-medium text-white hover:bg-red-700"
                    title={event.name}
                  >
                    {event.name}
                  </Link>
                ))}
                {dayEvents.length > 3 ? (
                  <span className="text-[10px] text-neutral-400">+{dayEvents.length - 3} daugiau</span>
                ) : null}
              </div>
            </button>
          );
        })}
      </div>

      {selectedDate ? (
        <AddEventForm
          date={selectedDate}
          categories={categories}
          onCancel={() => setSelectedDate(null)}
          onSuccess={() => setSelectedDate(null)}
        />
      ) : (
        <p className="text-xs text-neutral-400">Spustelėkite dieną, kad pridėtumėte naują įvykį.</p>
      )}
    </div>
  );
}
