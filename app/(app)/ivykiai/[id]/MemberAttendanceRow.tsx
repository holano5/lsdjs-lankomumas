"use client";

import { useState, useTransition } from "react";
import { clearAttendanceAction, markAttendanceAction } from "@/lib/actions/attendance";
import type { AttendanceRecord, AttendanceStatus, Member } from "@/lib/types";

const COLOR_STYLES: Record<AttendanceStatus, string> = {
  present: "bg-green-500 border-green-600",
  excused: "bg-yellow-400 border-yellow-500",
  unexcused: "bg-red-500 border-red-600",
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
  const [isPending, startTransition] = useTransition();

  function mark(status: AttendanceStatus, countsAgainstRecord: boolean | null) {
    setAsking(null);
    startTransition(async () => {
      const result = await markAttendanceAction(eventId, member.id, status, countsAgainstRecord);
      if (!result.error) {
        setRecord({
          id: record?.id ?? crypto.randomUUID(),
          event_id: eventId,
          member_id: member.id,
          status,
          counts_against_record: status === "present" ? null : countsAgainstRecord,
          marked_at: new Date().toISOString(),
        });
      }
    });
  }

  function clear() {
    setAsking(null);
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

        <div className="flex items-center gap-2">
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

          {(["present", "excused", "unexcused"] as AttendanceStatus[]).map((status) => (
            <button
              key={status}
              type="button"
              disabled={isPending}
              onClick={() => handleColorClick(status)}
              title={
                status === "present" ? "Dalyvavo" : status === "excused" ? "Nebuvo (pateisinta)" : "Nebuvo (nepateisinta)"
              }
              className={`h-7 w-7 rounded-full border-2 transition disabled:opacity-50 ${
                record?.status === status ? COLOR_STYLES[status] : "border-neutral-300 bg-white hover:bg-neutral-100"
              }`}
            />
          ))}
        </div>
      </div>

      {asking ? (
        <div className="mt-2 flex flex-wrap items-center gap-2 rounded-md bg-neutral-50 px-3 py-2 text-sm">
          <span className="text-neutral-700">
            Ar ši nebuvimo priežastis bus įskaičiuota į lankomumo statistiką?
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
