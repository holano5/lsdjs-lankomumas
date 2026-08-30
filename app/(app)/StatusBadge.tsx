import type { AttendanceStatus } from "@/lib/types";

const LABELS: Record<AttendanceStatus, string> = {
  present: "Dalyvavo",
  excused: "Nebuvo (pateisinta)",
  unexcused: "Nebuvo (nepateisinta)",
};

const STYLES: Record<AttendanceStatus, string> = {
  present: "bg-green-100 text-green-800",
  excused: "bg-yellow-100 text-yellow-800",
  unexcused: "bg-red-100 text-red-800",
};

export default function StatusBadge({
  status,
  countsAgainstRecord,
}: {
  status: AttendanceStatus;
  countsAgainstRecord: boolean | null;
}) {
  return (
    <span className="inline-flex items-center gap-1.5">
      <span className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${STYLES[status]}`}>
        {LABELS[status]}
      </span>
      {status !== "present" && (
        <span className="text-xs text-neutral-400">
          {countsAgainstRecord ? "įskaičiuota" : "neįskaičiuota"}
        </span>
      )}
    </span>
  );
}
