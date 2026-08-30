// Rankomis rašytas minimalus duomenų bazės tipas (atitinka supabase/schema.sql),
// kad Supabase klientas turėtų teisingus TypeScript tipus be papildomo generavimo žingsnio.

export type Database = {
  public: {
    Tables: {
      members: {
        Row: { id: string; name: string; created_at: string };
        Insert: { id?: string; name: string; created_at?: string };
        Update: { id?: string; name?: string; created_at?: string };
        Relationships: [];
      };
      categories: {
        Row: { id: string; name: string; created_at: string };
        Insert: { id?: string; name: string; created_at?: string };
        Update: { id?: string; name?: string; created_at?: string };
        Relationships: [];
      };
      events: {
        Row: { id: string; name: string; date: string; category_id: string; created_at: string };
        Insert: {
          id?: string;
          name: string;
          date: string;
          category_id: string;
          created_at?: string;
        };
        Update: {
          id?: string;
          name?: string;
          date?: string;
          category_id?: string;
          created_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: "events_category_id_fkey";
            columns: ["category_id"];
            isOneToOne: false;
            referencedRelation: "categories";
            referencedColumns: ["id"];
          },
        ];
      };
      attendance_records: {
        Row: {
          id: string;
          event_id: string;
          member_id: string;
          status: string;
          counts_against_record: boolean | null;
          marked_at: string;
        };
        Insert: {
          id?: string;
          event_id: string;
          member_id: string;
          status: string;
          counts_against_record?: boolean | null;
          marked_at?: string;
        };
        Update: {
          id?: string;
          event_id?: string;
          member_id?: string;
          status?: string;
          counts_against_record?: boolean | null;
          marked_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: "attendance_records_event_id_fkey";
            columns: ["event_id"];
            isOneToOne: false;
            referencedRelation: "events";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "attendance_records_member_id_fkey";
            columns: ["member_id"];
            isOneToOne: false;
            referencedRelation: "members";
            referencedColumns: ["id"];
          },
        ];
      };
    };
    Views: Record<string, never>;
    Functions: Record<string, never>;
  };
};
