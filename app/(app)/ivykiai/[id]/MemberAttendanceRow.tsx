"use client";

import { useState, useTransition } from "react";
import { clearAttendanceAction, markAttendanceAction } from "@/lib/actions/attendance";
import type { AttendanceRecord, AttendanceStatus, Member } from "@/lib/types";

const STATUSES: AttendanceStatus[] = ["present", "excused", "unexcused"];

const LABELS: Record<AttendanceStatus, string> = {
  present: "Dalyvavo",
  excused: "Pateisinta",
  unexcused: "Nepateisinta",
};

const DOT_STYLES: Record<AttendanceStatus, string> = {
  present: "bg-green-500",
  excused: "bg-yellow-400",
  unexcused: "bg-red-500",
};

const SELECTED_STYLES: Record<AttendanceStatus, string> = {
  present: "border-green-600 bg-green-50 text-green-800",
  excused: "border-yellow-500 bg-yellow-50 text-yellow-800",
  unexcused: "border-red-600 bg-red-50 text-red-800",
};

// Rodoma pasirinktam mygtukui, kol laukiama atsakymo į "ar įskaičiuoti" klausimą -
// punktyrinis rėmelis aiškiai parodo, kad žymėjimas dar nepatvirtintas.
const PENDING_STYLES: Record<AttendanceStatus, string> = {
  present: "border-green-500 border-dashed bg-white text-green-700 ring-2 ring-green-200",
  excused: "border-yellow-500 border-dashed bg-white text-yellow-700 ring-2 ring-yellow-200",
  unexcused: "border-red-500 border-dashed bg-white text-red-700 ring-2 ring-red-200",
};

export default function MemberAttendanceRow({
  eventId,
  member,
  initialRecord,
}: {
  eventId: string;
  member: Member;
  initialRecord: AttendanceRecord | null;
}) {
  const [record, setRecord] = useState<AttendanceRecord | null>(initialRecord);
  const [asking, setAsking] = useState<"excused" | "unexcused" | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  function mark(status: AttendanceStatus, countsAgainstRecord: boolean | null) {
    setAsking(null);
    setError(null);
    startTransition(async () => {
      const result = await markAttendanceAction(eventId, member.id, status, countsAgainstRecord);
      if (result.error) {
        setError(result.error);
        return;
      }
      setRecord({
        id: record?.id ?? crypto.randomUUID(),
        event_id: eventId,
        member_id: member.id,
        status,
        counts_against_record: status === "present" ? null : countsAgainstRecord,
        marked_at: new Date().toISOString(),
      });
    });
  }

  function clear() {
    setAsking(null);
    setError(null);
    startTransition(async () => {
      await clearAttendanceAction(eventId, member.id);
      setRecord(null);
    });
  }

  function handleColorClick(status: AttendanceStatus) {
    if (status === "present") {
      mark("present", null);
      return;
    }
    setAsking(status);
  }

  return (
    <div className="border-b border-neutral-100 py-3 last:border-0">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <span className="font-medium text-neutral-900">{member.name}</span>

        <div className="flex flex-wrap items-center gap-2">
          {STATUSES.map((status) => {
            const style =
              asking === status
                ? PENDING_STYLES[status]
                : asking === null && record?.status === status
                  ? SELECTED_STYLES[status]
                  : "border-neutral-300 bg-white text-neutral-600 hover:bg-neutral-50";
            return (
              <button
                key={status}
                type="button"
                disabled={isPending}
                onClick={() => handleColorClick(status)}
                className={`flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-medium transition disabled:opacity-50 ${style}`}
              >
                <span className={`h-2.5 w-2.5 rounded-full ${DOT_STYLES[status]}`} />
                {LABELS[status]}
              </button>
            );
          })}

          {record ? (
            <button
              type="button"
              onClick={clear}
              disabled={isPending}
              className="text-xs text-neutral-400 hover:text-neutral-700"
            >
              Išvalyti žymą
            </button>
          ) : (
            <span className="text-xs text-neutral-400">Nepažymėta</span>
          )}
        </div>
      </div>

      {error ? <p className="mt-2 text-sm text-red-600">{error}</p> : null}

      {asking ? (
        <div className="mt-2 flex flex-wrap items-center gap-2 rounded-md bg-neutral-50 px-3 py-2 text-sm">
          <span className="text-neutral-700">
            <strong>{LABELS[asking]}.</strong> Ar ši nebuvimo priežastis bus įskaičiuota į lankomumo statistiką?
          </span>
          <button
            type="button"
            onClick={() => mark(asking, true)}
            className="rounded-md bg-red-600 px-3 py-1 text-xs font-medium text-white hover:bg-red-700"
          >
            Taip
          </button>
          <button
            type="button"
            onClick={() => mark(asking, false)}
            className="rounded-md border border-neutral-300 px-3 py-1 text-xs font-medium text-neutral-700 hover:bg-neutral-100"
          >
            Ne
          </button>
          <button
            type="button"
            onClick={() => setAsking(null)}
            className="text-xs text-neutral-400 hover:text-neutral-700"
          >
            Atšaukti
          </button>
        </div>
      ) : null}
    </div>
  );
}
