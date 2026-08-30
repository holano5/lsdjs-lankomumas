import Link from "next/link";
import { notFound } from "next/navigation";
import { getMemberAttendanceSummary } from "@/lib/actions/attendance";
import StatusBadge from "../../StatusBadge";

function formatDate(dateStr: string) {
  return new Date(dateStr + "T00:00:00").toLocaleDateString("lt-LT", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export default async function MemberDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const summary = await getMemberAttendanceSummary(id);
  if (!summary) notFound();

  const { member, history, presentCount, countingAbsenceCount, rate } = summary;

  return (
    <div className="space-y-6">
      <div>
        <Link href="/nariai" className="text-sm text-neutral-500 hover:text-red-600">
          ← Visi nariai
        </Link>
        <h1 className="mt-1 text-xl font-bold text-neutral-900">{member.name}</h1>
      </div>

      <div className="rounded-lg border border-neutral-200 p-4">
        <h2 className="text-sm font-semibold text-neutral-700">Lankomumo rodiklis</h2>
        {rate === null ? (
          <p className="mt-2 text-sm text-neutral-500">
            Kol kas nėra pažymėtų lankomumo įrašų, kurie būtų įskaičiuoti į statistiką.
          </p>
        ) : (
          <>
            <p className="mt-1 text-3xl font-bold text-red-600">{Math.round(rate * 100)}%</p>
            <p className="mt-1 text-sm text-neutral-500">
              {presentCount} dalyvavo iš {presentCount + countingAbsenceCount} įskaičiuotų įvykių
            </p>
          </>
        )}
      </div>

      <div>
        <h2 className="mb-2 text-sm font-semibold text-neutral-700">Lankomumo istorija</h2>
        {history.length === 0 ? (
          <p className="text-sm text-neutral-500">Šis narys dar neturi lankomumo įrašų.</p>
        ) : (
          <div className="divide-y divide-neutral-100 rounded-lg border border-neutral-200">
            {history.map(({ record, event }) => (
              <div key={record.id} className="flex flex-wrap items-center justify-between gap-2 px-4 py-3">
                <div>
                  <Link href={`/ivykiai/${event.id}`} className="font-medium text-neutral-900 hover:text-red-600 hover:underline">
                    {event.name}
                  </Link>
                  <p className="text-xs text-neutral-500">
                    {formatDate(event.date)} · {event.category?.name ?? "Be kategorijos"}
                  </p>
                </div>
                <StatusBadge status={record.status} countsAgainstRecord={record.counts_against_record} />
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
