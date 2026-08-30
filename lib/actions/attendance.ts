"use server";

import { revalidatePath } from "next/cache";
import { getSupabaseServerClient } from "@/lib/supabase/server";
import type { AttendanceRecord, AttendanceStatus, EventWithCategory, Member } from "@/lib/types";

export async function getAttendanceForEvent(eventId: string): Promise<AttendanceRecord[]> {
  const supabase = getSupabaseServerClient();
  const { data, error } = await supabase
    .from("attendance_records")
    .select("*")
    .eq("event_id", eventId);
  if (error) throw new Error(error.message);
  return data as AttendanceRecord[];
}

export type MarkAttendanceResult = { error: string | null };

export async function markAttendanceAction(
  eventId: string,
  memberId: string,
  status: AttendanceStatus,
  countsAgainstRecord: boolean | null
): Promise<MarkAttendanceResult> {
  const supabase = getSupabaseServerClient();
  const { error } = await supabase.from("attendance_records").upsert(
    {
      event_id: eventId,
      member_id: memberId,
      status,
      counts_against_record: status === "present" ? null : countsAgainstRecord,
      marked_at: new Date().toISOString(),
    },
    { onConflict: "event_id,member_id" }
  );
  if (error) return { error: error.message };

  revalidatePath(`/ivykiai/${eventId}`);
  revalidatePath("/nariai");
  return { error: null };
}

export async function clearAttendanceAction(eventId: string, memberId: string): Promise<void> {
  const supabase = getSupabaseServerClient();
  const { error } = await supabase
    .from("attendance_records")
    .delete()
    .eq("event_id", eventId)
    .eq("member_id", memberId);
  if (error) throw new Error(error.message);
  revalidatePath(`/ivykiai/${eventId}`);
}

export type MemberHistoryEntry = {
  record: AttendanceRecord;
  event: EventWithCategory;
};

export type MemberAttendanceSummary = {
  member: Member;
  history: MemberHistoryEntry[];
  presentCount: number;
  countingAbsenceCount: number;
  excusedNotCountingCount: number;
  unexcusedNotCountingCount: number;
  rate: number | null; // 0..1, null if no relevant records yet
};

export async function getMemberAttendanceSummary(
  memberId: string
): Promise<MemberAttendanceSummary | null> {
  const supabase = getSupabaseServerClient();

  const { data: member, error: memberError } = await supabase
    .from("members")
    .select("*")
    .eq("id", memberId)
    .maybeSingle();
  if (memberError) throw new Error(memberError.message);
  if (!member) return null;

  const { data, error } = await supabase
    .from("attendance_records")
    .select("id, event_id, member_id, status, counts_against_record, marked_at, event:events(*, category:categories(*))")
    .eq("member_id", memberId)
    .order("date", { referencedTable: "events", ascending: false });
  if (error) throw new Error(error.message);

  const rows = (data ?? []) as unknown as Array<AttendanceRecord & { event: EventWithCategory }>;
  const history: MemberHistoryEntry[] = rows.map(({ event, ...record }) => ({ record, event }));

  let presentCount = 0;
  let countingAbsenceCount = 0;
  let excusedNotCountingCount = 0;
  let unexcusedNotCountingCount = 0;

  for (const entry of history) {
    const { status, counts_against_record } = entry.record;
    if (status === "present") {
      presentCount++;
    } else if (counts_against_record) {
      countingAbsenceCount++;
    } else if (status === "excused") {
      excusedNotCountingCount++;
    } else {
      unexcusedNotCountingCount++;
    }
  }

  const relevantTotal = presentCount + countingAbsenceCount;
  const rate = relevantTotal > 0 ? presentCount / relevantTotal : null;

  return {
    member: member as Member,
    history,
    presentCount,
    countingAbsenceCount,
    excusedNotCountingCount,
    unexcusedNotCountingCount,
    rate,
  };
}
