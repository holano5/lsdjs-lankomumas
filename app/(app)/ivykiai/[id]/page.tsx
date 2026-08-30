import { notFound } from "next/navigation";
import { getEvent } from "@/lib/actions/events";
import { getCategories } from "@/lib/actions/categories";
import { getMembers } from "@/lib/actions/members";
import { getAttendanceForEvent } from "@/lib/actions/attendance";
import EventHeader from "./EventHeader";
import MemberAttendanceRow from "./MemberAttendanceRow";

export default async function EventPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;

  const [event, categories, members, records] = await Promise.all([
    getEvent(id),
    getCategories(),
    getMembers(),
    getAttendanceForEvent(id),
  ]);

  if (!event) notFound();

  const recordByMember = new Map(records.map((r) => [r.member_id, r]));

  return (
    <div className="space-y-6">
      <EventHeader event={event} categories={categories} />

      <div>
        <h2 className="mb-2 text-sm font-semibold text-neutral-700">Lankomumas</h2>
        {members.length === 0 ? (
          <p className="text-sm text-neutral-500">
            Narių dar nėra. Pridėkite narių skiltyje „Nariai“, kad galėtumėte žymėti lankomumą.
          </p>
        ) : (
          <div className="rounded-lg border border-neutral-200 px-4">
            {members.map((member) => (
              <MemberAttendanceRow
                key={member.id}
                eventId={event.id}
                member={member}
                initialRecord={recordByMember.get(member.id) ?? null}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
