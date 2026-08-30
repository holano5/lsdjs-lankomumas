export type Member = {
  id: string;
  name: string;
  created_at: string;
};

export type Category = {
  id: string;
  name: string;
  created_at: string;
};

export type EventRow = {
  id: string;
  name: string;
  date: string;
  category_id: string;
  created_at: string;
};

export type EventWithCategory = EventRow & {
  category: Category | null;
};

export type AttendanceStatus = "present" | "excused" | "unexcused";

export type AttendanceRecord = {
  id: string;
  event_id: string;
  member_id: string;
  status: AttendanceStatus;
  counts_against_record: boolean | null;
  marked_at: string;
};
